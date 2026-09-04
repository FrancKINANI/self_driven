#!/bin/bash
# Create a new spec from template
# Usage: ./create-spec.sh "Spec Title"

set -e

TITLE="${1:-Untitled Spec}"
TIMESTAMP=$(date +"%Y-%m-%d %H:%M:%S")
SPEC_FILE=".specify/specs/${TIMESTAMP// /-}_${1// /-}.md"

# Create specs directory if needed
mkdir -p .specify/specs

# Copy template and fill in details
cat > "$SPEC_FILE" << EOF
# Spec: $TITLE

## Overview
- **Problem statement**: 
- **Goal**: 
- **Success criteria**: 

## Context
- **Background**: 
- **Related work**: 
- **Constraints**: 

## Approach
- **Proposed solution**: 
- **Key decisions**: 
- **Trade-offs**: 

## Implementation
- **Dependencies**: 
- **API changes**: 
- **User-facing changes**: 

## Verification
- **Test cases**: 
- **Manual verification**: 
- **Edge cases**:
EOF

echo "Spec created at $SPEC_FILE"