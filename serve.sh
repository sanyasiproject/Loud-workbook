#!/bin/sh
# Run the site locally at http://localhost:5173
cd "$(dirname "$0")" || exit 1
echo "Serving The Out Loud Workbook at http://localhost:5173  (Ctrl+C to stop)"
python3 -m http.server 5173
