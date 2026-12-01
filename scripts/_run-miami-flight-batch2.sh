#!/bin/bash
cd "C:\Users\HP\.claude\projects\ExperienceCurator"

declare -a ROUTES=(
  "Milan|MXP"
  "Montreal|YUL"
  "Moscow|SVO"
  "Mumbai|BOM"
  "Munich|MUC"
  "Nairobi|NBO"
  "New Delhi|DEL"
  "New York City|JFK"
  "Paris|CDG"
  "Philadelphia|PHL"
  "Rio de Janeiro|GIG"
  "Rome|FCO"
  "San Francisco|SFO"
  "Sao Paulo|GRU"
  "Seoul|ICN"
  "Shanghai|PVG"
  "Singapore|SIN"
  "Stockholm|ARN"
  "Sydney|SYD"
  "Tokyo|NRT"
  "Toronto|YYZ"
  "Vancouver|YVR"
  "Washington D.C.|IAD"
  "Zurich|ZRH"
)

for route in "${ROUTES[@]}"; do
  IFS='|' read -r city iata <<< "$route"
  slug=$(echo "$city" | tr '[:upper:] ' '[:lower:]_' | tr -d '.')
  outfile="scratchpad/miami-flights/${slug}.json"
  echo "=== $city ($iata) ==="
  node scripts/_flight-research-tool.mjs "$city" "$iata" "Miami" "MIA" "2027-04-25" "2027-05-07" "$outfile" 2>&1 | tail -3
done
echo "BATCH 2 COMPLETE"
