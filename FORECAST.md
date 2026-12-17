# Forecast for the next Korea University C exam

Coverage is A Book on C Chapters 1–12, with 50 minutes. The evidence is two same-scope reconstructed papers, older papers with somewhat different coverage, and textbook and tutor parallels. The two recent exams establish priorities but provide a small sample.

| Priority | Likely question family | Evidence and plausible variation |
| --- | --- | --- |
| Highest | Trace pointer expressions and arrays, especially arrays of string pointers | 2025 Q4–Q5 and 2026 Q8. Ch. 6 Ex. 35 uses the same 2×3 string table as the 2026 question. Expect changed indices, or a row pointer, element pointer, and character in one trace. |
| Highest | Evaluate a short expression or trace control flow | 70 of 200 reconstructed points across 2025–26. Practice cast placement, integer division, short-circuit side effects, shift precedence, and a loop that modifies its counter. |
| High | Trace function calls, recursion, and writes through pointer parameters | 2026 Q5–Q7, plus the closely related 2023 Q11. Expect to track independent frame variables and mutations of caller objects, or to sum or reverse a subarray. |
| High | Count processes or possible fork return values | One 10-point question in each recent year. A conditional second fork is a natural variant. Distinguish the count of processes reaching a line, positive child IDs, and zero returns. |
| Medium | Select valid syntax for function pointers, structs, or formatted I/O | 2025 Q6, Q8, Q9 and 2024 Q6. Expect to choose a matching pointer declaration or a valid call, or to explain a format specifier and its corresponding argument. |
| Medium | Reason about element sizes, unsigned masks, or string termination | 2025 Q5, Q8, Q10 and 2024 Q8. Practice the difference between sizeof on an array and on a pointer, and between a character and a NUL-terminated string. |
| Backup | Explain an allocation or data structure | Explicit allocation appeared in 2024. Review allocation lifetime and pointer ownership briefly. Older tree, sorting, and complexity material offers lower-priority practice. |

## Eight question shapes to rehearse

1. Predict the value and final side effects of a mixed logical expression and an increment.
2. Count processes reaching a print when the second fork is conditional on the first return value.
3. Compare the result of casting before integer division and casting after it.
4. Trace a loop with continue and an assignment to its loop counter.
5. Trace a function that receives one integer by value and modifies another through a pointer.
6. Trace a recursive function that stops at length zero and combines array elements on return.
7. Evaluate a recursive routine where a nested call receives the address of its caller's local variable.
8. Translate three expressions on a multidimensional string-pointer table into row, column, and character indices.

The last two are plausible longer questions. The historical scoring varied from ten equal questions in 2025 to six 10-point and two 20-point questions in 2026. If the next paper follows the 2026 format, budget four minutes per 10-point question and eight minutes per 20-point question, leaving ten minutes for review. A valid answer to an evaluation-order question should state its assumptions if the program can produce multiple outputs.

## Targeted textbook practice

PDF pages refer to the separate Exercises PDF.

- PDF p. 12 for chained assignment and p. 32 for Ch. 4 Ex. 20 on short-circuiting.
- PDF pp. 56, 59, 62–64 for Ch. 6 variants on pointer increments, sizeof, pointer declarations, and multidimensional indexing.
- PDF p. 117 for Ch. 12 Ex. 1–2 on repeated and conditional fork calls.
- Ch. 5 printed pp. 223–228 for recursive frames, Ch. 6 printed pp. 248–257 for pointer arithmetic and array arguments, and printed p. 285 for heap-allocated strings.
