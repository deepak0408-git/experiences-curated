#!/bin/bash
cd "C:\Users\HP\.claude\projects\ExperienceCurator"

declare -a ROUTES=(
  "Amsterdam|AMS"
  "Atlanta|ATL"
  "Bangalore|BLR"
  "Barcelona|BCN"
  "Beijing|PEK"
  "Berlin|BER"
  "Boston|BOS"
  "Buenos Aires|EZE"
  "Cairo|CAI"
  "Casablanca|CMN"
  "Chicago|ORD"
  "Dallas|DFW"
  "Doha|DOH"
  "Dubai|DXB"
  "Dublin|DUB"
  "Hong Kong|HKG"
  "Johannesburg|JNB"
  "London|LHR"
  "Los Angeles|LAX"
  "Madrid|MAD"
  "Manchester|MAN"
  "Manila|MNL"
  "Melbourne|MEL"
  "Mexico City|MEX"
)

for route in "${ROUTES[@]}"; do
  IFS='|' read -r city iata <<< "$route"
  slug=$(echo "$city" | tr '[:upper:] ' '[:lower:]_' | tr -d '.')
  outfile="scratchpad/miami-flights/${slug}.json"
  if [ -f "$outfile" ]; then
    echo "skip (exists): $city"
    continue
  fi
  echo "=== $city ($iata) ==="
  node scripts/_flight-research-tool.mjs "$city" "$iata" "Miami" "MIA" "2027-04-25" "2027-05-07" "$outfile" 2>&1 | tail -3
done
echo "BATCH 1 COMPLETE"
