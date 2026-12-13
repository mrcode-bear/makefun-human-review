#!/bin/sh
# Local test for the human-review entry: run main.ts, then check
# /output/entry.txt against the 180-character gate and the word cap.
set -eu
node main.ts
python3 -c "
import pathlib
t = pathlib.Path('/output/entry.txt').read_text(encoding='utf-8')
print('chars:', len(t))
print('words:', len(t.split()))
print('content:', t)
assert 1 <= len(t) <= 180, 'length out of gate range'
assert len(t.split()) <= 25, 'over 25 words'
assert '\n' not in t, 'not one line'
print('GATE PASS')
"
