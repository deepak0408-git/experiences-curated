#!/bin/bash
set -e
cd "c:/Users/HP/.claude/projects/ExperienceCurator"
mkdir -p bahrain-flights-batch2

DEP="2027-03-07"
RET="2027-03-19"
DEST_CITY="Bahrain"
DEST_IATA="BAH"

while IFS='|' read -r city iata; do
  echo "=== $city ($iata) ==="
  outfile="bahrain-flights-batch2/$(echo "$city" | tr ' ' '_').json"
  if [ -f "$outfile" ]; then
    echo "SKIP — already done: $outfile"
    continue
  fi
  node scripts/_flight-research-tool.mjs "$city" "$iata" "$DEST_CITY" "$DEST_IATA" "$DEP" "$RET" "$outfile" 2>&1 | tail -20
  echo "DONE: $city"
done < /tmp/batch2_origins.txt

echo "BATCH2_COMPLETE"
