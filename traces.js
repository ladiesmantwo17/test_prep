// Memory addresses in these diagrams are illustrative. Frames show the state
// after the highlighted operation, or while a call/evaluation is in progress.
window.traces = [
  {
    ch: 1,
    title: 'Assignment and output · 대입과 출력',
    intro: 'An int variable names a slot that stores an integer. An assignment computes the right-hand side and writes the result into the slot on the left. Follow one statement at a time.',
    code: `int score = 4;
int bonus = 3;
score = score + bonus;
printf("%d\\n", score);`,
    frames: [
      { line: 1, explain: 'The initializer stores 4 in score.', stack: '@100 score = 4' },
      { line: 2, explain: 'bonus has its own slot.', stack: '@100 score = 4\n@104 bonus = 3' },
      { line: 3, explain: 'Read 4 and 3, add them, then store 7 in score. bonus still holds 3.', stack: '@100 score = 7\n@104 bonus = 3' },
      { line: 4, explain: '%d displays an int. \\n starts a new line.', stack: '@100 score = 7\n@104 bonus = 3', out: '7\n' },
    ],
  },
  {
    ch: 2,
    title: 'Postfix, prefix and precedence · 증감과 우선순위',
    intro: 'Postfix i++ produces the old value and increments i. Prefix ++i increments i and produces the new value. Multiplication binds more tightly than addition.',
    code: `int i = 3;
int a = i++ + 2 * 4;
int b = ++i;
printf("%d %d %d\\n", a, b, i);`,
    frames: [
      { line: 1, explain: 'Initialize the counter to 3.', stack: '@100 i = 3' },
      { line: 2, explain: 'The addition uses the old i value 3 and the product 8. By the end of the statement, a is 11 and i is 4.', stack: '@100 i = 4\n@104 a = 11' },
      { line: 3, explain: '++i changes i from 4 to 5 and produces 5 for b.', stack: '@100 i = 5\n@104 a = 11\n@108 b = 5' },
      { line: 4, explain: 'Each argument reads its slot without changing it.', stack: '@100 i = 5\n@104 a = 11\n@108 b = 5', out: '11 5 5\n' },
    ],
  },
  {
    ch: 3,
    title: 'Casting before and after division · 형 변환',
    intro: 'Division of two ints discards the fractional part. When one operand is double and the other is int, the int converts to double before division.',
    code: `int n = 7, d = 2;
double a = (double)(n / d);
double b = (double)n / d;
printf("%.1f %.1f\\n", a, b);`,
    frames: [
      { line: 1, explain: 'Both operands start as ints.', stack: 'n = 7\nd = 2' },
      { line: 2, explain: 'n / d is integer division and gives 3. The outer cast turns 3 into 3.0.', stack: 'n = 7\nd = 2\na = 3.0' },
      { line: 3, explain: 'The left operand is 7.0. The right operand converts to 2.0, so division produces 3.5.', stack: 'n = 7\nd = 2\na = 3.0\nb = 3.5' },
      { line: 4, explain: 'Each %.1f prints one digit after the decimal point.', stack: 'n = 7\nd = 2\na = 3.0\nb = 3.5', out: '3.0 3.5\n' },
    ],
  },
  {
    ch: 4,
    title: 'Short-circuit side effects · 단락 평가',
    intro: '&& skips the right operand when the left operand is false. || skips the right operand when the left operand is true. In conditions, zero is false and every nonzero value is true.',
    code: `int x = 0, y = 2;
int a = x && ++y;
int b = y || ++x;
int c = (x == 0) && (++y == 3);
printf("%d %d %d | %d %d\\n", a, b, c, x, y);`,
    frames: [
      { line: 1, explain: 'x starts false and y starts true when used as conditions.', stack: 'x = 0\ny = 2' },
      { line: 2, explain: 'x is zero, so ++y is skipped. && produces 0.', stack: 'x = 0\ny = 2\na = 0' },
      { line: 3, explain: 'y is nonzero, so ++x is skipped. || produces 1.', stack: 'x = 0\ny = 2\na = 0\nb = 1' },
      { line: 4, explain: 'x == 0 is true, so the right operand runs. It increments y to 3 and compares that new value with 3.', stack: 'x = 0\ny = 3\na = 0\nb = 1\nc = 1' },
      { line: 5, explain: 'Only the right operand on line 4 changed a variable.', stack: 'x = 0\ny = 3\na = 0\nb = 1\nc = 1', out: '0 1 1 | 0 3\n' },
    ],
  },
  {
    ch: 4,
    title: 'A for loop with continue · 반복문',
    intro: 'A for loop tests its condition before each body execution. continue skips the rest of that body and goes straight to the for update expression.',
    code: `int sum = 0;
for (int i = 0; i < 5; ++i) {
    if (i == 1) continue;
    sum += i;
    if (i == 2) ++i;
}
printf("%d\\n", sum);`,
    frames: [
      { line: 1, explain: 'Start the running sum at zero.', stack: 'sum = 0' },
      { line: 2, explain: 'Initialize i to 0. The condition i < 5 is true.', stack: 'sum = 0\ni = 0' },
      { line: 4, explain: 'Add 0. The test on line 5 is false, then the for update raises i to 1.', stack: 'sum = 0\ni = 0' },
      { line: 3, explain: 'When i is 1, continue skips lines 4–5. The for update raises i to 2.', stack: 'sum = 0\ni = 1' },
      { line: 4, explain: 'Add 2 to the running sum.', stack: 'sum = 2\ni = 2' },
      { line: 5, explain: 'The body increments i to 3. The for update will immediately raise it to 4.', stack: 'sum = 2\ni = 3' },
      { line: 4, explain: 'The next body execution uses i = 4, adding 4.', stack: 'sum = 6\ni = 4' },
      { line: 7, explain: 'The update reached 5 and the condition failed. i has gone out of scope.', stack: 'sum = 6', out: '6\n' },
    ],
  },
  {
    ch: 5,
    title: 'Recursive array sum · 재귀와 호출 프레임',
    intro: 'Each call gets its own parameters. A recursive call can use the same array while its length parameter shrinks. The base case stops creating frames, then each pending call computes its return value.',
    code: `int sum(const int *a, int n) {
    if (n == 0) return 0;
    return a[n - 1] + sum(a, n - 1);
}
int main(void) {
    int a[] = {3, 5, 8};
    printf("%d\\n", sum(a, 3));
}`,
    frames: [
      { line: 6, explain: 'main creates one array with three integer slots.', stack: 'main\n  @100 a = [3, 5, 8]' },
      { line: 3, explain: 'The first sum call uses n = 3. Its addition needs a[2] and the return from sum(a, 2).', stack: 'sum: a → @100, n = 3\nmain: @100 a = [3, 5, 8]' },
      { line: 3, explain: 'The next frame uses n = 2 and still points to the original array.', stack: 'sum: a → @100, n = 2\nsum: a → @100, n = 3\nmain: @100 a = [3, 5, 8]' },
      { line: 3, explain: 'The n = 1 frame needs a[0] and the return from sum(a, 0).', stack: 'sum: a → @100, n = 1\nsum: a → @100, n = 2\nsum: a → @100, n = 3\nmain: @100 a = [3, 5, 8]' },
      { line: 2, explain: 'The n = 0 frame returns 0 without accessing the array.', stack: 'sum: a → @100, n = 0, returns 0\nsum: a → @100, n = 1\nsum: a → @100, n = 2\nsum: a → @100, n = 3\nmain: @100 a = [3, 5, 8]' },
      { line: 3, explain: 'The n = 1 frame adds a[0] = 3 to 0.', stack: 'sum: a → @100, n = 1, returns 3\nsum: a → @100, n = 2\nsum: a → @100, n = 3\nmain: @100 a = [3, 5, 8]' },
      { line: 3, explain: 'The n = 2 frame adds a[1] = 5 to 3.', stack: 'sum: a → @100, n = 2, returns 8\nsum: a → @100, n = 3\nmain: @100 a = [3, 5, 8]' },
      { line: 3, explain: 'The n = 3 frame adds a[2] = 8 to 8.', stack: 'sum: a → @100, n = 3, returns 16\nmain: @100 a = [3, 5, 8]' },
      { line: 7, explain: 'The return value from the outermost call is the argument printed by main.', stack: 'main: @100 a = [3, 5, 8]', out: '16\n' },
    ],
  },
  {
    ch: 5,
    title: 'Recursive writes through pointers · 재귀와 포인터 쓰기',
    intro: 'A pointer parameter is copied into a new frame, but it still points to the same object as the address passed by the caller. Track which frame owns each local, then follow every arrow before applying an assignment.',
    code: `int step(int n, int *p) {
    int local = n;
    if (n == 0) {
        *p += 4;
        return 0;
    }
    int back = step(n - 1, &local);
    *p += local;
    return local + back;
}
int main(void) {
    int x = 1;
    int result = step(2, &x);
    printf("%d %d\\n", x, result);
}`,
    frames: [
      { line: 12, explain: 'main owns x at @100.', stack: 'main: @100 x = 1' },
      { line: 2, explain: 'The n = 2 frame has a new local at @200. Its p points to x.', stack: 'step(2): p → @100, @200 local = 2\nmain: @100 x = 1' },
      { line: 2, explain: 'The n = 1 frame receives &local from step(2). It also creates its own local at @300.', stack: 'step(1): p → @200, @300 local = 1\nstep(2): p → @100, @200 local = 2\nmain: @100 x = 1' },
      { line: 4, explain: 'The base case points to @300, so it changes the n = 1 frame’s local from 1 to 5.', stack: 'step(0): p → @300, @400 local = 0\nstep(1): p → @200, @300 local = 5\nstep(2): p → @100, @200 local = 2\nmain: @100 x = 1' },
      { line: 8, explain: 'The base call returned 0 into back. step(1) writes 5 through p, changing @200 from 2 to 7.', stack: 'step(1): p → @200, @300 local = 5, back = 0\nstep(2): p → @100, @200 local = 7\nmain: @100 x = 1' },
      { line: 9, explain: 'step(1) returns 5 + 0, which becomes back in step(2).', stack: 'step(1): local = 5, back = 0, returns 5\nstep(2): p → @100, @200 local = 7\nmain: @100 x = 1' },
      { line: 8, explain: 'step(2) writes its updated local value 7 through p, raising x from 1 to 8.', stack: 'step(2): p → @100, @200 local = 7, back = 5\nmain: @100 x = 8' },
      { line: 9, explain: 'step(2) returns 7 + 5 = 12. main stores that return value in result.', stack: 'step(2): local = 7, back = 5, returns 12\nmain: @100 x = 8' },
      { line: 14, explain: 'The final x reflects a write through a pointer. result comes from the return value.', stack: 'main: @100 x = 8, result = 12', out: '8 12\n' },
    ],
  },
  {
    ch: 5,
    title: 'Calling through a function pointer · 함수 포인터',
    intro: 'A function pointer stores a reference to a function with a matching return and parameter type. The parentheses in int (*pick)(int) make pick a pointer to a function taking int and returning int.',
    code: `int twice(int n) { return 2 * n; }
int square(int n) { return n * n; }
int main(void) {
    int (*pick)(int) = twice;
    int a = pick(3);
    pick = square;
    int b = pick(3);
    printf("%d %d\\n", a, b);
}`,
    frames: [
      { line: 4, explain: 'The function name twice supplies the function pointer.', stack: 'main: pick → twice', static: 'Functions: twice(int), square(int)' },
      { line: 1, explain: 'pick(3) invokes twice. Its parameter n is 3 and its return value is 6.', stack: 'twice: n = 3, returns 6\nmain: pick → twice', static: 'Functions: twice(int), square(int)' },
      { line: 6, explain: 'a already holds 6. Updating pick changes which function the next call uses.', stack: 'main: pick → square, a = 6', static: 'Functions: twice(int), square(int)' },
      { line: 2, explain: 'The same argument now reaches square, which returns 9.', stack: 'square: n = 3, returns 9\nmain: pick → square, a = 6', static: 'Functions: twice(int), square(int)' },
      { line: 8, explain: 'The two calls used the same pointer variable and different function targets.', stack: 'main: pick → square, a = 6, b = 9', static: 'Functions: twice(int), square(int)', out: '6 9\n' },
    ],
  },
  {
    ch: 6,
    title: 'A 2 × 3 table of string pointers · 문자열 포인터 배열',
    intro: 'Each row contains three pointers to strings. Select a row, then a pointer in that row, then a character inside its string. In these expressions, adding 1 to m moves by a whole row and adding 1 to a row expression moves by one pointer slot.',
    code: `const char *m[2][3] = {
    {"sun", "map", "lake"},
    {"river", "kite", "pine"}
};
char a = ***m;
char b = **(m[1] + 1);
char c = (*(*(m + 1) + 2))[1];
printf("%c %c %c\\n", a, b, c);`,
    frames: [
      { line: 4, explain: 'The six slots hold pointers. The characters live in the string literals. This diagram uses eight-byte pointer slots as an example.', stack: 'row 0 @104: [→ @500, → @510, → @520]\nrow 1 @128: [→ @530, → @540, → @550]', static: '@500 "sun\\0"   @510 "map\\0"\n@520 "lake\\0"  @530 "river\\0"\n@540 "kite\\0"  @550 "pine\\0"' },
      { line: 5, explain: '*m selects row 0. **m reads the pointer in column 0. The final * reads its first character, m[0][0][0].', stack: 'm → row 0 @104\nrow 0, col 0 @104 → @500\na = \'s\'', static: '@500 "sun\\0"' },
      { line: 6, explain: 'm[1] names row 1. Adding 1 selects column 1. Two dereferences read m[1][1][0].', stack: 'm[1] → row 1 @128\nrow 1, col 1 @136 → @540\na = \'s\', b = \'k\'', static: '@540 "kite\\0"' },
      { line: 7, explain: 'm + 1 points to row 1. *(m + 1) names that row. Adding 2 selects column 2, then [1] reads the second character of "pine".', stack: 'm + 1 → row 1 @128\nrow 1, col 2 @144 → @550\na = \'s\', b = \'k\', c = \'i\'', static: '@550 "pine\\0"' },
      { line: 8, explain: 'The equivalent indices are m[0][0][0], m[1][1][0], and m[1][2][1].', stack: 'a = \'s\'\nb = \'k\'\nc = \'i\'', out: 's k i\n' },
    ],
  },
  {
    ch: 6,
    title: 'Allocation and lifetime · 동적 할당',
    intro: 'malloc reserves storage and returns its address on success. The pointer variable is a separate object. Initialize the allocated elements before reading them, then call free when the last use is finished.',
    code: `int *p = malloc(2 * sizeof *p);
if (p == NULL) return 1;
p[0] = 9;
*(p + 1) = 6;
printf("%d\\n", p[0] + p[1]);
free(p);
p = NULL;`,
    frames: [
      { line: 1, explain: 'On the successful path, p stores the address of space for two ints. The example uses four-byte ints.', stack: '@100 p → @800', heap: '@800 p[0] = uninitialized\n@804 p[1] = uninitialized' },
      { line: 2, explain: 'If allocation failed, p would be NULL and this code would exit before dereferencing it. Here the check is false.', stack: '@100 p → @800', heap: '@800 p[0] = uninitialized\n@804 p[1] = uninitialized' },
      { line: 3, explain: 'p[0] writes the first allocated element.', stack: '@100 p → @800', heap: '@800 p[0] = 9\n@804 p[1] = uninitialized' },
      { line: 4, explain: 'Adding one to an int pointer advances by one int. Dereferencing p + 1 writes the second element.', stack: '@100 p → @800', heap: '@800 p[0] = 9\n@804 p[1] = 6' },
      { line: 5, explain: 'Both elements have been written. Their sum is 15.', stack: '@100 p → @800', heap: '@800 p[0] = 9\n@804 p[1] = 6', out: '15\n' },
      { line: 6, explain: 'free ends the allocation’s lifetime. The local pointer slot still exists, and using its old pointer value is unsafe.', stack: '@100 p = invalid pointer value', heap: '@800–@807 released', out: '15\n' },
      { line: 7, explain: 'Assign NULL to give p a known value that points to no object.', stack: '@100 p = NULL', heap: '@800–@807 released', out: '15\n' },
    ],
  },
  {
    ch: 6,
    title: 'Pointer movement and character writes · 포인터 이동',
    intro: 'Track the pointer value separately from the character it selects. In *p++, postfix ++ binds first. In (*p)++, the parentheses apply the increment to the selected character.',
    code: `char word[] = "code";
char *p = word;
char first = *p++;
(*p)++;
printf("%c %s %s\\n", first, word, p);`,
    frames: [
      { line: 1, explain: 'word is a modifiable array. Initialization copies four letters and the string terminator.', stack: '@100 word: [c][o][d][e][\\0]' },
      { line: 2, explain: 'The array expression supplies the address of word[0].', stack: '@100 word: [c][o][d][e][\\0]\np → @100' },
      { line: 3, explain: 'Dereference the old pointer value to read c. After the statement, p points to word[1].', stack: '@100 word: [c][o][d][e][\\0]\np → @101\nfirst = \'c\'' },
      { line: 4, explain: 'The selected character is incremented while p stays at @101. The example assumes ASCII character codes.', stack: '@100 word: [c][p][d][e][\\0]\np → @101\nfirst = \'c\'' },
      { line: 5, explain: 'word starts at index 0. Printing p as a string starts at index 1 and uses the same terminator.', stack: '@100 word: [c][p][d][e][\\0]\np → @101\nfirst = \'c\'', out: 'c cpde pde\n' },
    ],
  },
  {
    ch: 6,
    title: 'Writing a caller’s integer · 값 전달과 간접 쓰기',
    intro: 'A call copies every argument value into its parameter. An ordinary int parameter has its own slot. A pointer parameter has its own slot too, but its stored address lets the function reach another object.',
    code: `void change(int a, int *b) {
    a += 2;
    *b += a;
}
int main(void) {
    int x = 3, y = 7;
    change(x, &y);
    printf("%d %d\\n", x, y);
}`,
    frames: [
      { line: 6, explain: 'main owns separate slots for x and y.', stack: 'main: @100 x = 3, @104 y = 7' },
      { line: 1, explain: 'a gets a copy of 3. b gets a copy of y’s address.', stack: 'change: @200 a = 3, b → @104\nmain: @100 x = 3, @104 y = 7' },
      { line: 2, explain: 'a += 2 changes the function’s slot @200 to 5. x still holds 3.', stack: 'change: @200 a = 5, b → @104\nmain: @100 x = 3, @104 y = 7' },
      { line: 3, explain: '*b names y at @104, so the update stores 7 + 5 = 12 there.', stack: 'change: @200 a = 5, b → @104\nmain: @100 x = 3, @104 y = 12' },
      { line: 8, explain: 'The function’s frame is gone. main reads its own x and the updated y.', stack: 'main: @100 x = 3, @104 y = 12', out: '3 12\n' },
    ],
  },
  {
    ch: 7,
    title: 'Set, test and clear bit masks · 비트 마스크',
    intro: 'Number bits from the right starting at 0. Shifting 1u left by k makes an unsigned mask with bit k set. Use | to set a bit, & to test it, and & with a complemented mask to clear it.',
    code: `unsigned flags = 5u;
unsigned mask = 1u << 1;
flags |= mask;
int on = (flags & mask) != 0;
flags &= ~mask;
printf("%d %u\\n", on, flags);`,
    frames: [
      { line: 1, explain: 'The low four bits of 5 are 0101. Higher bits are zero.', stack: 'flags = 5 (…0101)' },
      { line: 2, explain: 'Shift the 1 one position to the left to select bit 1.', stack: 'flags = 5 (…0101)\nmask  = 2 (…0010)' },
      { line: 3, explain: '0101 OR 0010 gives 0111. Bit 1 becomes 1 and the other bits keep their values.', stack: 'flags = 7 (…0111)\nmask  = 2 (…0010)' },
      { line: 4, explain: '0111 AND 0010 gives 0010, which is nonzero. The comparison produces 1.', stack: 'flags = 7 (…0111)\nmask  = 2 (…0010)\non    = 1' },
      { line: 5, explain: '~mask has zeros at bit 1 and ones at every other position. AND clears just bit 1.', stack: 'flags = 5 (…0101)\nmask  = 2 (…0010)\non    = 1' },
      { line: 6, explain: 'on records the earlier result. flags now holds 5 again.', stack: 'flags = 5 (…0101)\nmask  = 2 (…0010)\non    = 1', out: '1 5\n' },
    ],
  },
  {
    ch: 8,
    title: 'Macro substitution and grouping · 매크로',
    intro: 'The preprocessor substitutes tokens for a macro before the compiler interprets expressions. Parentheses around the arguments and the replacement expression preserve the intended grouping.',
    code: `#define BAD(x) x * x
#define SQUARE(x) ((x) * (x))
int a = BAD(2 + 1);
int b = SQUARE(2 + 1);
printf("%d %d\\n", a, b);`,
    frames: [
      { line: 1, explain: 'The preprocessor records the replacement x * x.', tree: 'BAD(x) → x * x' },
      { line: 2, explain: 'SQUARE places parentheses around each occurrence of x and around the whole result.', tree: 'BAD(x) → x * x\nSQUARE(x) → ((x) * (x))' },
      { line: 3, explain: 'BAD(2 + 1) expands to 2 + 1 * 2 + 1. Multiplication takes precedence, giving 5.', tree: 'BAD(2 + 1)\n└─ 2 + (1 * 2) + 1', stack: 'a = 5' },
      { line: 4, explain: 'SQUARE(2 + 1) expands to ((2 + 1) * (2 + 1)), giving 9. Both macros substitute x twice, so use arguments without side effects in these examples.', tree: 'SQUARE(2 + 1)\n└─ (2 + 1) * (2 + 1)', stack: 'a = 5\nb = 9' },
      { line: 5, explain: 'The two initializers were compiled from different token sequences.', stack: 'a = 5\nb = 9', out: '5 9\n' },
    ],
  },
  {
    ch: 9,
    title: 'Struct values and pointers · 구조체',
    intro: 'A struct groups named fields. Copying a struct value creates a separate value with the same fields. Use the dot operator on a struct object and the arrow operator on a pointer to one.',
    code: `struct Point { int x, y; };
struct Point a = {2, 5};
struct Point b = a;
struct Point *p = &a;
p->x += 3;
b.y = 9;
printf("%d %d | %d %d\\n", a.x, a.y, b.x, b.y);`,
    frames: [
      { line: 1, explain: 'The type defines a pair of int fields named x and y.', tree: 'struct Point\n├─ int x\n└─ int y' },
      { line: 2, explain: 'Initialize a.x to 2 and a.y to 5.', stack: '@100 a = {x: 2, y: 5}' },
      { line: 3, explain: 'b is a separate object, initialized with copies of both fields.', stack: '@100 a = {x: 2, y: 5}\n@108 b = {x: 2, y: 5}' },
      { line: 4, explain: 'p stores the address of a.', stack: '@100 a = {x: 2, y: 5}\n@108 b = {x: 2, y: 5}\np → @100' },
      { line: 5, explain: 'p->x is the same member as (*p).x, which is a.x here.', stack: '@100 a = {x: 5, y: 5}\n@108 b = {x: 2, y: 5}\np → @100' },
      { line: 6, explain: 'b.y belongs to b. Writing it leaves a.y at 5.', stack: '@100 a = {x: 5, y: 5}\n@108 b = {x: 2, y: 9}\np → @100' },
      { line: 7, explain: 'Read the two fields from each struct.', stack: '@100 a = {x: 5, y: 5}\n@108 b = {x: 2, y: 9}\np → @100', out: '5 5 | 2 9\n' },
    ],
  },
  {
    ch: 10,
    title: 'Following and updating links · 연결 리스트',
    intro: 'A singly linked list stores the address of the next node in each node. head identifies the first node and NULL marks the end. This example links local nodes, so the trace focuses on the links.',
    code: `struct Node { int v; struct Node *next; };
struct Node tail = {8, NULL};
struct Node first = {3, &tail};
struct Node *head = &first;
struct Node middle = {5, head->next};
head->next = &middle;
for (struct Node *p = head; p; p = p->next)
    printf("%d ", p->v);
putchar('\\n');`,
    frames: [
      { line: 2, explain: 'tail has value 8 and no successor.', stack: 'tail @136: {v: 8, next: NULL}', tree: '8 → NULL' },
      { line: 4, explain: 'first points to tail. head points to first, so traversal starts at 3.', stack: 'head → @104\nfirst @104: {v: 3, next: @136}\ntail  @136: {v: 8, next: NULL}', tree: 'head → 3 → 8 → NULL' },
      { line: 5, explain: 'Save the old successor in middle.next. Traversal from head still reaches tail directly.', stack: 'head → @104\nfirst  @104: {v: 3, next: @136}\nmiddle @120: {v: 5, next: @136}\ntail   @136: {v: 8, next: NULL}', tree: 'head → 3 → 8 → NULL\n           ↑\n       5 ──┘' },
      { line: 6, explain: 'Make middle the successor of first. middle already links to tail.', stack: 'head → @104\nfirst  @104: {v: 3, next: @120}\nmiddle @120: {v: 5, next: @136}\ntail   @136: {v: 8, next: NULL}', tree: 'head → 3 → 5 → 8 → NULL' },
      { line: 8, explain: 'p starts at head, so the first print reads the value 3.', stack: 'head → @104\np → @104 (first)', tree: 'head → 3 → 5 → 8 → NULL', out: '3 ' },
      { line: 8, explain: 'The update follows first.next to middle. The next print reads 5.', stack: 'head → @104\np → @120 (middle)', tree: 'head → 3 → 5 → 8 → NULL', out: '3 5 ' },
      { line: 8, explain: 'The next update follows middle.next to tail and prints 8.', stack: 'head → @104\np → @136 (tail)', tree: 'head → 3 → 5 → 8 → NULL', out: '3 5 8 ' },
      { line: 9, explain: 'tail.next is NULL, so the loop condition fails. putchar adds the line break.', stack: 'head → @104', tree: 'head → 3 → 5 → 8 → NULL', out: '3 5 8 \n' },
    ],
  },
  {
    ch: 11,
    title: 'Parsing text with sscanf · 서식 입력',
    intro: 'sscanf reads from a string. A conversion such as %d stores the parsed result through the supplied pointer. The return value counts successful assignments.',
    code: `const char *text = "17 blue";
int n = 0;
char word[5] = "";
int matched = sscanf(text, "%d %4s", &n, word);
if (matched == 2)
    printf("%d %s\\n", n, word);`,
    frames: [
      { line: 1, explain: 'text points to the input characters in a string literal.', stack: 'text → @500', static: '@500 "17 blue\\0"' },
      { line: 3, explain: 'word has five char slots. The empty-string initializer sets them all to zero.', stack: '@100 n = 0\n@104 word = [\\0][\\0][\\0][\\0][\\0]\ntext → @500', static: '@500 "17 blue\\0"' },
      { line: 4, explain: '%d reads 17 and writes it through &n. The format’s whitespace advances past the space in the input.', stack: '@100 n = 17\n@104 word = [\\0][\\0][\\0][\\0][\\0]\ntext → @500', static: '@500 "17 blue\\0"\n         ↑ next: b' },
      { line: 4, explain: '%4s copies up to four characters and then writes a terminator. word supplies the address of its first slot. Two assignments succeeded.', stack: '@100 n = 17\n@104 word = [b][l][u][e][\\0]\ntext → @500\nmatched = 2', static: '@500 "17 blue\\0"' },
      { line: 6, explain: 'The check succeeded, so both values are printed.', stack: '@100 n = 17\n@104 word = [b][l][u][e][\\0]\nmatched = 2', out: '17 blue\n' },
    ],
  },
  {
    ch: 12,
    title: 'One successful fork · 프로세스 생성',
    intro: 'A process is a running instance of a program with its own memory. POSIX fork() creates a child process. Both continue after the same call. The parent receives the child’s positive process ID (PID), and the child receives 0. A failed fork returns −1 and creates no child. This trace follows a successful call.',
    code: `int n = 10;
pid_t r = fork();
if (r == 0) ++n;
printf("%d\\n", n);`,
    frames: [
      { line: 1, explain: 'One original process, P, starts with n = 10.', stack: 'P: n = 10', tree: 'P' },
      { line: 2, explain: 'A single call makes one child C. Give C an example process ID of 201. P gets 201, C gets 0, and each has a separate n initialized to 10.', stack: 'P: r = 201, n = 10\nC: r =   0, n = 10', tree: 'P\n└─ C (PID 201)' },
      { line: 3, explain: 'The condition is false in P and true in C. C increments its own copy of n.', stack: 'P: r = 201, n = 10\nC: r =   0, n = 11', tree: 'P\n└─ C (PID 201)' },
      { line: 4, explain: 'Both processes reach the print. The scheduler can run either one first. The output pane shows one possible order.', stack: 'P: r = 201, n = 10\nC: r =   0, n = 11', tree: 'P prints 10\n└─ C prints 11', out: '10\n11\n' },
    ],
  },
  {
    ch: 12,
    title: 'A conditional second fork · 조건부 fork',
    intro: 'Track which processes reach each fork call. Every successful call adds one child. A child from a later fork inherits the variable values its parent held at that call. This example assumes both calls succeed.',
    code: `pid_t a = fork();
pid_t b = -2;
if (a == 0)
    b = fork();
printf("%d %d\\n", a == 0, b == 0);`,
    frames: [
      { line: 1, explain: 'Only P executes the first fork. P gets its child’s PID, represented by 201. Its child C gets 0.', stack: 'P: a = 201\nC: a = 0', tree: 'P\n└─ C (PID 201)' },
      { line: 2, explain: 'Both processes initialize their own b to −2.', stack: 'P: a = 201, b = −2\nC: a =   0, b = −2', tree: 'P\n└─ C (PID 201)' },
      { line: 3, explain: 'Only C has a == 0, so only C executes line 4.', stack: 'P: a = 201, b = −2\nC: a =   0, b = −2', tree: 'P → skips line 4\n└─ C → executes line 4' },
      { line: 4, explain: 'C creates G. Both have a = 0, inherited from C’s first fork result. The assignment stores G’s PID in C and 0 in G. P keeps its sentinel in b.', stack: 'P: a = 201, b = −2\nC: a =   0, b = 202\nG: a =   0, b =   0', tree: 'P\n└─ C (PID 201)\n   └─ G (PID 202)' },
      { line: 5, explain: 'Three processes reach the print, including two newly created processes. Each prints its own comparison results. This is one possible order.', stack: 'P: a = 201, b = −2\nC: a =   0, b = 202\nG: a =   0, b =   0', tree: 'P prints 0 0\n└─ C prints 1 0\n   └─ G prints 1 1', out: '0 0\n1 0\n1 1\n' },
    ],
  },
];
