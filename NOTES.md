# NOTES — Warning Label for Humans

## Entry (final)
WARNING: Functions exclusively under threat. Do not offer more time; additional time will be spent not working.
- 111 characters (no newline), 17 words, 1 line. Gate: 1–180 chars, max 25 words, 1 line — PASS.

## Advisor rankings
Two independent advisors each drafted 12 labels and ranked them pairwise per the judge brief (funniest + most painfully true + reads as a warning label).

- **Groq (openai/gpt-oss-120b)** #1: "WARNING: Procrastination module active; expect deadlines to be met approximately 48 hours after panic mode initiates." (117 chars, 16 words). #2 memory ("overwritten by cat videos"), #3 caffeine ("philosophical ramblings at 3 AM").
- **OpenRouter (baidu/ernie-5.5-flash-preview:free)** #1: the chosen line. #2 hunger ("Fuel and temperament are the same system"), #3 memory ("Every embarrassment stored permanently; names and passwords not included").

Both advisors independently ranked a procrastination line #1. Tiebreak went to the Ernie line: it is tighter (111 vs 117 chars), its second clause ("additional time will be spent not working") is the hardest punchline of either draft, and "Do not offer more time" is a pure warning-label imperative. Runner-up: Groq's procrastination line.

Note: OpenRouter's first choice (google/gemma-4-26b-a4b-it:free) hit 429 twice; Ernie 5.5 Flash answered on the first try.

## Design
- main.ts embeds the entry as a const, self-checks the sealed gate (1–180 chars, 1 line, max 25 words), and writes it with a trailing newline to /output/entry.txt. Deterministic, no I/O besides the write.
- entry.txt is the same text with a trailing newline (matches what the GitHub upload produces — see the Alien 1-byte newline lesson).
- README carries the three live make.fun badges from the requirements template plus a "Why this line" paragraph.
