#!/bin/bash

# Target files
TARGETS=("GEMINI.md" "CLAUDE.md")
SOURCE="AGENTS.md"

# Check if SOURCE exists
if [ ! -f "$SOURCE" ]; then
  echo "Error: $SOURCE not found."
  exit 1
fi

# Sync content to each target
for TARGET in "${TARGETS[@]}"; do
  cp "$SOURCE" "$TARGET"
  echo "Synced $SOURCE -> $TARGET"
done

echo "Sync complete."
