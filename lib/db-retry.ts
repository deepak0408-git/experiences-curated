// Bounded retry wrapper for transient, read-only DB failures.
// Never apply to checkout/payment/webhook mutations — retrying a write risks
// double-charging/double-writing (idempotency risk). See
// project_homepage_db_statement_timeout_incident memory for why this exists:
// a stale pooled connection (Fluid Compute freeze/resume) can hand a request
// a dead socket, surfacing as pg's "Connection terminated unexpectedly" or a
// raw ECONNRESET/ETIMEDOUT — these are safe to retry on a fresh client.
// 57014 (statement timeout) is deliberately excluded by default: it can mean
// the query is genuinely slow, and blindly retrying a 2-minute-timeout query
// doubles load/latency during a real problem instead of fixing a stale socket.
//
// Fix #6, 18 Dec 2026: widened from a single fixed 150ms retry to a short
// backoff loop, and from a message-substring allowlist to matching on error
// *class* (any pg connect-acquire/connection failure) — see the memory's
// "18 Dec 2026" entry. A multi-minute connectivity blip (observed: ~5 min,
// 71 failed requests across many unrelated event packs) outlives a single
// 150ms retry; a bounded loop gives a longer outage more chances to clear
// without retrying indefinitely during a genuinely broken connection.

type ReadRetryOptions = {
  operation: string;
  retryStatementTimeout?: boolean;
};

const RETRY_DELAYS_MS = [150, 500, 1500];

const RETRYABLE_CODES = new Set([
  "ECONNRESET",
  "ETIMEDOUT",
  "EPIPE",
  "ECONNREFUSED",
  "57P01",
  "57P02",
  "57P03",
]);

// Error-class signals, not exact message strings — a pg pool connect-acquire
// or connection-lifecycle failure, regardless of its exact wording. Message
// substrings are kept only as a fallback for the rare case a driver surfaces
// no code at all; the class checks below are what should catch new wording
// variants without needing a fresh patch per incident.
const RETRYABLE_MESSAGE_SUBSTRINGS = [
  "connection terminated unexpectedly",
  "timeout exceeded when trying to connect",
  "connection terminated",
  "connect etimedout",
  "connect econnrefused",
  "client has encountered a connection error",
];

function getErrorChain(error: unknown): Array<{ code?: unknown; message?: unknown; cause?: unknown; name?: unknown }> {
  const chain: Array<{ code?: unknown; message?: unknown; cause?: unknown; name?: unknown }> = [];
  const seen = new Set<unknown>();
  let current: unknown = error;

  while (current && typeof current === "object" && !seen.has(current)) {
    seen.add(current);
    const item = current as { code?: unknown; message?: unknown; cause?: unknown; name?: unknown };
    chain.push(item);
    current = item.cause;
  }

  return chain;
}

function isConnectionClassError(item: { code?: unknown; message?: unknown; name?: unknown }): boolean {
  const code = typeof item.code === "string" ? item.code : "";
  const message = typeof item.message === "string" ? item.message.toLowerCase() : "";

  if (RETRYABLE_CODES.has(code)) return true;

  // Any error whose message is actually about connecting/the connection
  // itself (not the query's own result) — catches new wording variants of
  // the same underlying failure class without needing a new substring added
  // for every incident. Deliberately broad on "connect"/"connection" paired
  // with "timeout"/"terminated"/"closed"/"refused"/"reset", since a pg pool
  // connect-acquire failure is always phrased around one of those pairs.
  const mentionsConnection = message.includes("connect");
  const mentionsFailureWord =
    message.includes("timeout") ||
    message.includes("terminated") ||
    message.includes("closed") ||
    message.includes("refused") ||
    message.includes("reset");
  if (mentionsConnection && mentionsFailureWord) return true;

  if (RETRYABLE_MESSAGE_SUBSTRINGS.some((s) => message.includes(s))) return true;

  return false;
}

function isRetryableReadError(error: unknown, retryStatementTimeout: boolean): boolean {
  return getErrorChain(error).some((item) => {
    if (isConnectionClassError(item)) return true;

    const code = typeof item.code === "string" ? item.code : "";
    const message = typeof item.message === "string" ? item.message.toLowerCase() : "";
    if (retryStatementTimeout && code === "57014" && message.includes("statement timeout")) return true;

    return false;
  });
}

function getErrorCode(error: unknown): string | undefined {
  return getErrorChain(error).find((item) => typeof item.code === "string")?.code as string | undefined;
}

export async function withReadDbRetry<T>(
  operationFn: () => PromiseLike<T>,
  options: ReadRetryOptions,
): Promise<T> {
  let lastError: unknown;

  try {
    return await operationFn();
  } catch (firstError) {
    lastError = firstError;
    if (!isRetryableReadError(firstError, options.retryStatementTimeout ?? false)) {
      throw firstError;
    }
  }

  const originalCode = getErrorCode(lastError);

  for (let attempt = 0; attempt < RETRY_DELAYS_MS.length; attempt++) {
    console.warn("[DB] Transient read failure; retrying", {
      operation: options.operation,
      attempt: attempt + 1,
      of: RETRY_DELAYS_MS.length,
      code: getErrorCode(lastError) ?? "UNKNOWN",
      message: lastError instanceof Error ? lastError.message : String(lastError),
    });

    await new Promise((resolve) => setTimeout(resolve, RETRY_DELAYS_MS[attempt]));

    try {
      const result = await operationFn();
      console.info("[DB] Read retry succeeded", {
        operation: options.operation,
        attempt: attempt + 1,
        originalCode: originalCode ?? "UNKNOWN",
      });
      return result;
    } catch (retryError) {
      lastError = retryError;
      // Only keep retrying if the new failure is still a retryable
      // connection-class error — don't burn the remaining budget on a
      // different, non-transient error the retry itself surfaced.
      if (!isRetryableReadError(retryError, options.retryStatementTimeout ?? false)) {
        break;
      }
    }
  }

  console.error("[DB] Read retry failed", {
    operation: options.operation,
    originalCode: originalCode ?? "UNKNOWN",
    finalCode: getErrorCode(lastError) ?? "UNKNOWN",
    message: lastError instanceof Error ? lastError.message : String(lastError),
  });
  throw lastError;
}
