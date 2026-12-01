#!/usr/bin/env python3
"""Smoke test: 2 phrase_up, 2 phrase_down, 2 generate_story — Groq by default.
Run from server/: venv/bin/python test_ai.py
For Gemini: AI_PROVIDER=gemini venv/bin/python test_ai.py  (note: 13s between calls for quota)
"""
import os
import sys

os.environ.setdefault("AI_PROVIDER", "groq")
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import ai_service  # noqa: E402

ai_count   = 0
stub_count = 0


def call(label, fn, *args):
    global ai_count, stub_count
    result = fn(*args)
    source = result.pop("_source", "ai")
    if source == "stub":
        stub_count += 1
        tag = "STUB"
    else:
        ai_count += 1
        tag = "AI  "
    print(f"  [{tag}] {label}")
    return result


# --- phrase_up ---
print("\n=== phrase_up ===")
r1 = call(
    "cramping/moderate",
    ai_service.phrase_up,
    {"location": "lower_abdomen", "quality": "cramping",
     "intensity": "moderate", "timing": "comes_and_goes"},
)
r2 = call(
    "pounding/severe",
    ai_service.phrase_up,
    {"location": "head", "quality": "pounding",
     "intensity": "severe", "timing": "constant"},
)
print(f"  caregiver: {r1.get('caregiver_text')}")
print(f"  caregiver: {r2.get('caregiver_text')}")

# --- phrase_down ---
print("\n=== phrase_down ===")
r3 = call("simple",   ai_service.phrase_down, "Is your stomach hurting?", "simple")
r4 = call("moderate", ai_service.phrase_down, "Can you show me where the pain is?", "moderate")
print(f"  question: {r3.get('simple_question')}")
print(f"  question: {r4.get('simple_question')}")

# --- generate_story ---
print("\n=== generate_story ===")
s1 = call(
    "first_period/simple",
    ai_service.generate_story,
    {"name": "{name}", "comprehension_level": "simple"},
    "first_period",
)
s2 = call(
    "going_to_the_doctor/simple",
    ai_service.generate_story,
    {"name": "{name}", "comprehension_level": "simple"},
    "going_to_the_doctor",
)

# --- Print one story ---
print("\n=== Story (first_period) ===")
title = s1.get("title", "").replace("{name}", "Priya")
print(f"  Title: {title}")
for i, p in enumerate(s1.get("pages", []), 1):
    print(f"  Page {i}: {p['text']}  [hint: {p['image_hint']}]")

print(f"\n=== Done: {ai_count} AI, {stub_count} stub ===\n")
