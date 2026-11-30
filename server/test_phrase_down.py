#!/usr/bin/env python3
"""Test phrase_down across 5 caregiver questions × 3 reading levels."""

import sys
import time

sys.path.insert(0, ".")

import ai_service

QUESTIONS = [
    "Does the medication help with your symptoms?",
    "Where does it hurt the most?",
    "Do you have any nausea or vomiting?",
    "Is the pain worse at night or during the day?",
    "Can you rate your pain on a scale from 1 to 10?",
]

LEVELS = ["simple", "moderate", "standard"]

# Wrap the stub so we can count fallbacks without touching production code
_original_stub = ai_service._stub_phrase_down
stub_count = 0


def _counting_stub(question: str, reading_level: str) -> dict:
    global stub_count
    stub_count += 1
    return _original_stub(question, reading_level)


ai_service._stub_phrase_down = _counting_stub

total = 0
for q in QUESTIONS:
    print(f"\nQuestion: {q!r}")
    for level in LEVELS:
        result = ai_service.phrase_down(q, level)
        total += 1
        print(f"  [{level:8s}] {result['simple_question']!r}")
        print(f"           hints={result['pictograph_hints']}")
        if total < len(QUESTIONS) * len(LEVELS):
            time.sleep(2)

gemini_count = total - stub_count
print(f"\n--- Summary: gemini={gemini_count}, stub={stub_count} (of {total} calls) ---")
