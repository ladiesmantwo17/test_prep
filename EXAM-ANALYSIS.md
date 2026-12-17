# Exam source analysis

This analysis uses the 2025 and 2026 Huffman reconstructions as the primary evidence, based on your indication that they match this year's coverage. You confirmed Chapters 1–12 of A Book on C and a 50-minute exam. Question counts below describe the reconstructed papers.

| Topic | 2025 | 2026 | Relevant questions |
| --- | ---: | ---: | --- |
| Arrays, pointers, functions, recursion | 30 | 60 | 2025 Q4, Q5, Q9; 2026 Q5–Q8 |
| Expressions, types, control flow | 40 | 30 | 2025 Q1–Q3, Q10; 2026 Q1, Q3, Q4 |
| Process creation with fork | 10 | 10 | Q7 in 2025; Q2 in 2026 |
| Structs | 10 | 0 | 2025 Q6 |
| Formatted input/output | 10 | 0 | 2025 Q8 |

2025 combines short calculations, multiple choice, and syntax selection. 2026 demands more written tracing. Its two 20-point questions cover a multidimensional array of string pointers and recursion with mutation through pointers. Time yourself on those two patterns. For every recursive call, write the arguments, target of each pointer, caller state, output, and return value.

## Where to look when you miss a question

Page numbers are the printed textbook pages.

| Mistake | A Book on C | Tutor packet |
| --- | --- | --- |
| Missed operator grouping, conversions, integer division, or casts | §§2.9–2.11, pp. 83–89; §§3.4–3.6, pp. 114–121; §3.11, pp. 131–134; §9.3, p. 415 | 1 |
| Missed short-circuiting, loop flow, or switch | §4.4, pp. 154–157; §4.9, pp. 167–169; §§4.15–4.17, pp. 179–183 | 2–3 |
| Confused a passed value with a caller variable | §5.7, pp. 206–208; §§6.2–6.6, pp. 248–257 | 4 |
| Lost the state of a recursive call | §5.14, pp. 223–228, especially the recursive sum on p. 224 | Use 2026 Q6 before Q8 |
| Lost track of the type after indexing or dereferencing | §§6.10–6.13, pp. 270–290, especially pp. 279–280 and 284 | 3–4 |
| Confused function-pointer declaration and invocation | §6.16, pp. 293–296 | 4 |
| Missed struct member syntax | §§9.1–9.2, pp. 407–414 | 3 |
| Missed formatted input or output | §§11.1–11.3, pp. 493–504 | 1 |
| Lost track of how many processes reach a line | §12.1, pp. 555–557; exercise 1, p. 586 | Use 2025 Q7 and 2026 Q2 |

## Scoring reconstructed questions

For 2026 Q5 and Q7, a single printed output requires an assumption about the order of argument evaluation. Write down your assumption and trace both orders when reviewing. Q5 also uses an implicit return type in the reconstruction. In 2025 Q9, two choices are valid function-pointer syntax. In 2025 Q5, a numeric byte difference based on casting pointers to int relies on platform assumptions.

C11 section 6.5.2.2 paragraph 10 covers function-call sequencing. https://oifans.cn/docs/c11/n1570.html

## Extra practice after the diagnostic

- Tutor packet 1 PDF pp. 12–16 for recursion, 21–22 for short-circuiting, 30–32 for precedence, and 40–41 for the closest analogue to 2026 Q5.
- Tutor packet 2 PDF pp. 3–7 for switch fallthrough and 9–12 for bitwise operators. Packet 3 PDF pp. 12–13 for continue and break, and 23–27 for string operations. Packet 4 PDF pp. 39–43 for function pointers and array indexing.
- For additional targeted practice, use 2024 Q6 for function-pointer arrays, Q7 for recursive reversal, Q10 for 2D arrays, and 2023 Q11 for pointer writes. The textbook exercise PDF p. 117 has a three-fork problem.

