#!/bin/bash
# Create a new plan from an approved spec
# Usage: ./create-plan.sh "Plan Title" "Spec File"

set -e

TITLE="${1:-Untitled Plan}"
SPEC_FILE="${2:-}"

if [ -z "$SPEC_FILE" ]; then
    echo "Usage: ./create-plan.sh \"Plan Title\" \"Spec File Path\""
    exit 1
fi

PLAN_FILE=".specify/plans/${TIMESTAMP// /-}_${1// /-}.md"

# Create plans directory if needed
mkdir -p .specify/plans

cat > "$PLAN_FILE" << EOF
# Plan: $TITLE

## Overview
- **Objective**: 
- **Scope**: 

## Steps
1. 
2. 
3. 
4. 
5. 

## Dependencies
- 
- 
- 

## Risks & Mitigations
- 
- 

## Success Criteria
- 
-
EOF

echo "Plan created at $PLAN_FILE"