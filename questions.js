// Snippets assume the required headers. Each "// In main" block follows the helper above it.
window.questions = [
  // Diagnostic, one question per chapter
  {
    id: 'd1', ch: 1, topic: 'Output · 출력',
    prompt: 'What does the program print? Enter two integers separated by a comma.',
    code: `int n = 17;
printf("%d,%d", n / 5, n % 5);`,
    answers: ['3,2'],
    why: 'Three full groups of 5 use 15. The remaining 2 is the remainder.',
    rule: 'For positive integers, / counts whole groups and % gives the remainder.', points: 10
  },
  {
    id: 'd2', ch: 2, topic: 'Assignment · 대입 연산자',
    prompt: 'Give the final values in the form x,y,z.',
    code: `int x = 2, y = 4, z = 3;
x += y = z * 2;
printf("%d,%d,%d", x, y, z);`,
    answers: ['8,6,3'],
    why: 'The expression groups as x += (y = z * 2). Assign 6 to y, then add the assigned value to x.',
    rule: 'Assignments group from right to left. An assignment expression has the assigned value.', points: 10
  },
  {
    id: 'd3', ch: 3, topic: 'Type conversion · 형 변환',
    prompt: 'Enter a,b as printed, with one decimal place each.',
    code: `int n = 15;
double a = (double)(n / 2);
double b = (double)n / 2;
printf("%.1f,%.1f", a, b);`,
    answers: ['7.0,7.5'],
    why: 'Integer division yields 7 before the first cast. In the second expression 15.0 is already a double when division starts.',
    rule: 'Cast an operand before division to keep the fractional part.', points: 10
  },
  {
    id: 'd4', ch: 4, topic: 'Short-circuiting · 단락 평가',
    prompt: 'Enter the final values in the form a,b,r.',
    code: `int a = 2, b = 0;
int r = (a-- || ++b) && (b++ > 0);
printf("%d,%d,%d", a, b, r);`,
    answers: ['1,1,0'],
    why: 'The old a is 2, so || skips ++b. The left group is true and && tests the old b, which is 0. The test fails and b still increments.',
    rule: 'An evaluated postfix increment changes the object even if the test fails.', points: 10
  },
  {
    id: 'd5', ch: 5, topic: 'Recursion · 재귀 호출',
    prompt: 'What digits appear, in order? Enter one continuous string of digits.',
    code: `void visit(int n) {
    if (n == 0) return;
    printf("%d", n);
    visit(n - 1);
    printf("%d", n);
}
// In main
visit(3);`,
    answers: ['321123'],
    why: 'The first prints give 3, 2, 1. The call with 0 returns immediately. The waiting calls then print their own n in the order 1, 2, 3.',
    rule: 'Trace statements before the recursive call on entry and those after it on return.', points: 10
  },
  {
    id: 'd6', ch: 6, topic: 'Pointer increments · 포인터 증가',
    prompt: 'Enter x,y,a[1] as three comma-separated integers.',
    code: `int a[] = {4, 8, 12};
int *p = a;
int x = *p++;
int y = ++*p;
printf("%d,%d,%d", x, y, a[1]);`,
    answers: ['4,9,9'],
    why: 'The first read uses a[0] and advances p to a[1]. The second statement increments a[1] to 9 and stores that new value in y.',
    rule: '*p++ means *(p++). ++*p means ++(*p).', points: 10
  },
  {
    id: 'd7', ch: 7, topic: 'Bit masks · 비트 마스크',
    prompt: 'What is printed? Enter one decimal integer.',
    code: `unsigned int x = 0xB6u;
printf("%u", (x >> 2) & 7u);`,
    answers: ['5'],
    why: 'The low byte is 10110110. Shifting right twice leaves 00101101. Masking with 00000111 keeps 101, which is 5.',
    rule: 'Shift the desired bits to the right edge, then mask off the higher bits.', points: 10
  },
  {
    id: 'd8', ch: 8, topic: 'Macro expansion · 매크로 치환',
    prompt: 'After preprocessing, what value is printed? Enter one integer.',
    code: `#define DOUBLE(x) x + x
int n = 4;
printf("%d", 3 * DOUBLE(n));`,
    answers: ['16'],
    why: 'Expansion gives 3 * n + n. Multiplication binds first, giving 12 + 4.',
    rule: 'Expand a macro exactly as written. Parenthesize each parameter and the entire expression when defining it.', points: 10
  },
  {
    id: 'd9', ch: 9, topic: 'Struct members · 구조체 멤버',
    prompt: 'Enter the printed pair in the form a.x,b.x.',
    code: `struct Point { int x, y; };
struct Point a = {2, 5}, b = a;
struct Point *p = &b;
p->x += a.y;
printf("%d,%d", a.x, b.x);`,
    answers: ['2,7'],
    why: 'The initialization copies both integers to b. The pointer selects b, so its x becomes 2 + 5 while a.x stays 2.',
    rule: 'p->x is (*p).x. A struct copy has its own member storage.', points: 10
  },
  {
    id: 'd10', ch: 10, topic: 'Linked lists · 연결 리스트',
    prompt: 'Enter the sum printed by this traversal as one integer.',
    code: `struct Node { int v; struct Node *next; };
struct Node c = {9, NULL}, b = {5, &c}, a = {2, &b};
a.next = b.next;
int sum = 0;
for (struct Node *p = &a; p; p = p->next)
    sum += p->v;
printf("%d", sum);`,
    answers: ['11'],
    why: 'The new link from a points directly to c. The traversal visits 2 and 9, skipping b.',
    rule: 'Follow the current next links from the head until NULL.', points: 10
  },
  {
    id: 'd11', ch: 11, topic: 'Formatted input · 서식 입력',
    prompt: 'Enter count,x,c as printed. Use a bare character for c.',
    code: `int x;
char c;
int count = sscanf("27 Z", "%d %c", &x, &c);
printf("%d,%d,%c", count, x, c);`,
    answers: ['2,27,Z'],
    why: 'The integer conversion stores 27. The space in the format skips whitespace before %c reads Z. Two assignments succeed.',
    rule: 'scanf-family functions count successful assignments. A space in the format skips input whitespace.', points: 10
  },
  {
    id: 'd12', ch: 12, topic: 'Process creation · 프로세스 생성',
    prompt: 'Start with one process. All fork calls succeed. Enter total processes at the end,new children created.',
    code: `fork();
fork();
fork();
// Count here`,
    answers: ['8,7'],
    why: 'The population doubles from 1 to 2, 4, then 8. The original process is included in 8, leaving 7 new children.',
    rule: 'Each successful fork creates one child. Count how many processes execute each call.', points: 10
  },

  // Practice, two per chapter followed by six additional traces
  {
    id: 'p1', ch: 1, topic: 'Digit extraction · 자릿수 추출',
    prompt: 'Enter the three digits in print order, including any zero.',
    code: `int n = 507;
printf("%d", n % 10);
n /= 10;
printf("%d%d", n % 10, n / 10);`,
    answers: ['705'],
    why: 'The first remainder is 7. After division n is 50, so the next remainder is 0 and the quotient is 5.',
    rule: 'For nonnegative n, n % 10 extracts the last digit and n / 10 removes it.', points: 10
  },
  {
    id: 'p2', ch: 1, topic: 'Loop totals · 반복문 누적',
    prompt: 'Enter the final values in the form total,i.',
    code: `int total = 0, i = 1;
while (i <= 8) {
    total += i;
    i *= 2;
}
printf("%d,%d", total, i);`,
    answers: ['15,16'],
    why: 'The body adds 1, 2, 4 and 8. The next test sees 16, so the loop stops.',
    rule: 'Include the update after the last successful test.', points: 10
  },
  {
    id: 'p3', ch: 2, topic: 'Precedence · 연산자 우선순위',
    prompt: 'Enter the printed result as one integer.',
    code: `int a = 20, b = 6;
int x = a / b * 3 + a % b;
printf("%d", x);`,
    answers: ['11'],
    why: 'The division gives 3. Multiplying by 3 gives 9, and adding the remainder 2 gives 11.',
    rule: 'The operators *, / and % share precedence and group left to right.', points: 10
  },
  {
    id: 'p4', ch: 2, topic: 'Postfix operators · 후위 연산자',
    prompt: 'Enter the final values in the form i,j,k.',
    code: `int i = 4, j = 6;
int k = i++ * --j;
i += k / j;
printf("%d,%d,%d", i, j, k);`,
    answers: ['9,5,20'],
    why: 'The product uses the old i and the new j, giving 4 × 5. On the next line i is 5, and 20 / 5 adds 4.',
    rule: 'Prefix yields the new value. Postfix yields the old value.', points: 10
  },
  {
    id: 'p5', ch: 3, topic: 'Character arithmetic · 문자 연산',
    prompt: 'Enter a decimal integer and a bare character, separated by a comma.',
    code: `char c = '7';
int n = c - '0';
printf("%d,%c", n + 5, '0' + n - 2);`,
    answers: ['12,5'],
    why: 'The codes for decimal digits are consecutive. Subtracting the code for zero gives 7. Adding 5 to the code for zero produces the digit 5.',
    rule: "Convert a digit character to its number with c - '0'.", points: 10
  },
  {
    id: 'p6', ch: 3, topic: 'Truncation · 소수부 버림',
    prompt: 'Assume C11. Give the output in the form a,b,c.',
    code: `int a = (int)-4.75;
int b = -14 / 3;
int c = -14 % 3;
printf("%d,%d,%d", a, b, c);`,
    answers: ['-4,-4,-2'],
    why: 'Both -4.75 and the quotient -14 / 3 truncate toward zero. To recover -14 from (-4) × 3, the remainder must be -2.',
    rule: 'For a representable integer quotient, (a / b) * b + a % b equals a.', points: 10
  },
  {
    id: 'p7', ch: 4, topic: 'Loop control · 반복문 제어',
    prompt: 'Enter the final values in the form i,sum.',
    code: `int i, sum = 0;
for (i = 0; i < 8; ++i) {
    if (i == 2) { i += 2; continue; }
    if (i == 6) break;
    sum += i;
}
printf("%d,%d", i, sum);`,
    answers: ['6,6'],
    why: 'The body adds 0 and 1. At 2 it sets i to 4 and continues through the update to 5. It adds 5 and breaks at 6.',
    rule: 'In a for loop, continue goes to the update. break exits immediately.', points: 10
  },
  {
    id: 'p8', ch: 4, topic: 'Switch fallthrough · 연속 실행',
    prompt: 'What is printed? Enter one integer.',
    code: `int k = 2, n = 3;
switch (k) {
    case 1: n += 4; break;
    case 2: n *= 2;
    case 3: n -= 1;
    default: n += 5;
}
printf("%d", n);`,
    answers: ['10'],
    why: 'Execution starts at case 2. The next values are 6, 5 and 10 because control continues through both remaining labels.',
    rule: 'Once a case is selected, execution continues until a control transfer or the end of the switch.', points: 10
  },
  {
    id: 'p9', ch: 5, topic: 'Value and address · 값과 주소 전달',
    prompt: 'Enter x,y,r after the call as comma-separated integers.',
    code: `int mix(int a, int *b) {
    a += *b;
    *b = a - 1;
    return a + *b;
}
// In main
int x = 4, y = 3;
int r = mix(x, &y);
printf("%d,%d,%d", x, y, r);`,
    answers: ['4,6,13'],
    why: 'The local a becomes 7. Writing 6 through b changes y. The result is 7 + 6, and x retains its original 4.',
    rule: 'C copies each argument. A copied address still points to the original object.', points: 10
  },
  {
    id: 'p10', ch: 5, topic: 'Recursive subtraction · 재귀 뺄셈',
    prompt: 'What does the call return? Enter one integer.',
    code: `int diff(const int *a, int n) {
    if (n == 0) return 0;
    return a[0] - diff(a + 1, n - 1);
}
// In main
int v[] = {8, 3, 5, 2};
printf("%d", diff(v + 1, 3));`,
    answers: ['0'],
    why: 'The first element is 3 because the call starts at v + 1. Unwind from the base case to get 2 − 0 = 2, 5 − 2 = 3 and 3 − 3 = 0.',
    rule: 'Keep the parentheses of nested calls when combining return values.', points: 10
  },
  {
    id: 'p11', ch: 6, topic: 'Row pointers · 행 포인터',
    prompt: 'Enter the two printed integers separated by a comma.',
    code: `int a[3][2] = {{4, 9}, {5, 7}, {6, 8}};
int (*p)[2] = a + 1;
printf("%d,%d", (*p)[1], **(p + 1));`,
    answers: ['7,6'],
    why: 'The pointer starts at row 1, whose column 1 is 7. Advancing by one row and taking its first integer yields 6.',
    rule: 'A pointer to an array advances by a whole array with each +1.', points: 10
  },
  {
    id: 'p12', ch: 6, topic: 'Function pointers · 함수 포인터',
    prompt: 'Which declaration makes both calls valid? Enter the uppercase letter A, B or C.',
    code: `int inc(int x) { return x + 1; }
// In main, choose one declaration
// A   int *f(int);
// B   int (*f)(int) = inc;
// C   int (*f)(int, int) = inc;
printf("%d,%d", f(2), (*f)(4));`,
    answers: ['B'],
    why: 'B points to a function taking one int and returning int. A declares a function returning a pointer. C requires two arguments. With B, the calls print 3,5.',
    rule: 'Place parentheses around *f in a function pointer declaration.', points: 10
  },
  {
    id: 'p13', ch: 7, topic: 'Shift precedence · 시프트 우선순위',
    prompt: 'Enter the decimal results in the form a,b.',
    code: `unsigned int a = 3u << 1 + 2;
unsigned int b = (3u << 1) + 2;
printf("%u,%u", a, b);`,
    answers: ['24,8'],
    why: 'The first shift count is 1 + 2, giving 3 × 8. The second expression shifts 3 once to get 6 and then adds 2.',
    rule: 'Addition and subtraction bind more tightly than shifts.', points: 10
  },
  {
    id: 'p14', ch: 7, topic: 'Bit toggling · 비트 반전',
    prompt: 'What is the final x? Enter one decimal integer.',
    code: `unsigned int x = 13u;
x &= ~4u;
x ^= 3u;
printf("%u", x);`,
    answers: ['10'],
    why: 'Clearing the bit worth 4 changes the low four bits from 1101 to 1001. Toggling the last two bits gives 1010.',
    rule: 'Use x & ~mask to clear selected bits and x ^ mask to toggle them.', points: 10
  },
  {
    id: 'p15', ch: 8, topic: 'Macro arguments · 매크로 인수',
    prompt: 'Enter the two printed values separated by a comma.',
    code: `#define SQ(x) (x * x)
#define SQUARE(x) ((x) * (x))
printf("%d,%d", SQ(2 + 3), SQUARE(2 + 3));`,
    answers: ['11,25'],
    why: 'SQ expands to (2 + 3 * 2 + 3), yielding 11. SQUARE expands to ((2 + 3) * (2 + 3)), yielding 25.',
    rule: 'Put parentheses around every occurrence of an expression parameter.', points: 10
  },
  {
    id: 'p16', ch: 8, topic: 'Conditional compilation · 조건부 컴파일',
    prompt: 'Enter the two letters printed, without quotes or separators.',
    code: `#define MODE 0
#ifdef MODE
putchar('A');
#else
putchar('B');
#endif
#if MODE
putchar('C');
#else
putchar('D');
#endif`,
    answers: ['AD'],
    why: 'The macro exists, so the first branch prints A. Its replacement value is zero, so the second test selects D.',
    rule: '#ifdef checks existence. #if evaluates the expanded integer expression.', points: 10
  },
  {
    id: 'p17', ch: 9, topic: 'Struct pointers · 구조체 포인터',
    prompt: 'Enter the two printed integers separated by a comma.',
    code: `struct Pair { int lo, hi; };
struct Pair a[] = {{1, 6}, {3, 8}};
struct Pair *p = a;
int x = (p++)->hi;
p->lo += x;
printf("%d,%d", x, (*p).lo);`,
    answers: ['6,9'],
    why: 'The old p selects the first pair, giving x = 6. The updated p points to the second pair, whose lo becomes 3 + 6.',
    rule: 'After p++ on a struct pointer, p points to the next struct in the array.', points: 10
  },
  {
    id: 'p18', ch: 9, topic: 'Struct copies · 구조체 복사',
    prompt: 'Enter the output in the form a.n,b.n,v.',
    code: `struct Box { int n; int *p; };
int v = 3;
struct Box a = {2, &v}, b = a;
b.n += 4;
*b.p += b.n;
printf("%d,%d,%d", a.n, b.n, v);`,
    answers: ['2,6,9'],
    why: 'The two n members are separate. Both pointer members hold &v, so adding the new b.n through b.p changes v to 9.',
    rule: 'Copying a pointer member copies its address value. The pointed-to object remains shared.', points: 10
  },
  {
    id: 'p19', ch: 10, topic: 'Dynamic allocation · 동적 할당',
    prompt: 'Assume malloc succeeds. Enter the two printed integers separated by a comma.',
    code: `struct Node { int v; struct Node *next; };
struct Node *head = malloc(sizeof *head);
head->v = 4;
head->next = NULL;
struct Node *q = head;
q->v += 3;
printf("%d,%d", head->v, q->v);
free(head);`,
    answers: ['7,7'],
    why: 'One allocation creates one node. Both pointers select that same node, so the write through q is visible through head before free.',
    rule: 'Track allocations separately from pointer variables. Free each allocation once after the last use.', points: 10
  },
  {
    id: 'p20', ch: 10, topic: 'Recursive lists · 연결 리스트 재귀',
    prompt: 'Enter the digits printed, in order, with no separators.',
    code: `struct Node { int v; struct Node *next; };
void show(const struct Node *p) {
    if (!p) return;
    show(p->next);
    printf("%d", p->v);
}
// In main
struct Node c = {2, NULL}, b = {6, &c}, a = {4, &b};
show(&a);`,
    answers: ['264'],
    why: 'Calls descend through 4, 6 and 2 to NULL. The pending prints run from the tail back to the head.',
    rule: 'Printing after a recursive visit to next reverses the output order.', points: 10
  },
  {
    id: 'p21', ch: 11, topic: 'Input width · 입력 필드 폭',
    prompt: 'Enter count,word,c using bare letters for the text fields.',
    code: `char word[4], c;
int count = sscanf("plane", "%3s%c", word, &c);
printf("%d,%s,%c", count, word, c);`,
    answers: ['2,pla,n'],
    why: 'The first conversion stores p, l, a and a terminator. The next unread character is n. Both assignments succeed.',
    rule: 'Leave one extra byte for the terminator when reading a string with a field width.', points: 10
  },
  {
    id: 'p22', ch: 11, topic: 'Suppressed input · 입력 대입 억제',
    prompt: 'Enter the printed values in the form count,x,y.',
    code: `int x = -1, y = -1;
int count = sscanf("8 31 X", "%*d%d%d", &x, &y);
printf("%d,%d,%d", count, x, y);`,
    answers: ['1,31,-1'],
    why: 'The first conversion consumes 8 without assignment. The next stores 31 in x. The final conversion fails on X, leaving y unchanged.',
    rule: 'A suppressed conversion consumes input and contributes zero to the assignment count.', points: 10
  },
  {
    id: 'p23', ch: 12, topic: 'Conditional fork · 조건부 프로세스 생성',
    prompt: 'Start with one process. All fork calls succeed. Enter the counts of P and C printed, in the form P,C.',
    code: `pid_t r = fork();
if (r > 0) fork();
puts(r > 0 ? "P" : "C");`,
    answers: ['2,1'],
    why: 'Only the original parent runs the second fork. Both processes from that call retain the positive first result. The first child has r equal to zero.',
    rule: 'A later fork copies the saved value of an earlier return unless the program reassigns it.', points: 10
  },
  {
    id: 'p24', ch: 12, topic: 'Fork in a loop · 반복문과 fork',
    prompt: 'Start with one process. All fork calls succeed. Enter the number of processes reaching the end as one integer.',
    code: `for (int i = 0; i < 3; ++i) {
    if (fork() == 0) break;
}
// Count here`,
    answers: ['4'],
    why: 'Only the parent continues the loop. Each of its three children breaks immediately. All three and the original parent reach the end.',
    rule: 'Separate processes that stay in the loop from those that have already exited it.', points: 10
  },
  {
    id: 'p25', ch: 4, topic: 'Logical side effects · 논리식의 부수 효과',
    prompt: 'Enter the final values in the form x,y,r.',
    code: `int x = 0, y = 2;
int r = x++ && --y || (x == 1 && y++);
printf("%d,%d,%d", x, y, r);`,
    answers: ['1,3,1'],
    why: 'The first && sees the old x of zero and skips --y. The right group sees x equal to 1. It evaluates y++, which yields 2 and leaves y at 3.',
    rule: 'Group && before ||. Each logical operator yields 0 or 1.', points: 10
  },
  {
    id: 'p26', ch: 5, topic: 'Shared recursion · 재귀와 공유 변수',
    prompt: 'Enter the values after the call in the form x,r.',
    code: `int grow(int *p, int n) {
    if (!n) return *p;
    int old = *p;
    *p += n;
    int t = grow(p, n - 1);
    return old + t;
}
// In main
int x = 2;
int r = grow(&x, 3);
printf("%d,%d", x, r);`,
    answers: ['8,22'],
    why: 'The saved values are 2, 5 and 7, while x grows to 8. The base returns 8. Returning through the waiting calls gives 15, 20 and 22.',
    rule: 'Keep a separate old value for every frame and one shared row for the pointed-to object.', points: 10
  },
  {
    id: 'p27', ch: 5, topic: 'Local addresses · 지역 변수의 주소',
    prompt: 'Enter the two values printed in the form x,r.',
    code: `int adjust(int n, int *p) {
    int y = *p + 1;
    if (n > 0) adjust(n - 1, &y);
    *p += y;
    return y;
}
// In main
int x = 2;
int r = adjust(2, &x);
printf("%d,%d", x, r);`,
    answers: ['14,12'],
    why: 'The local y values start at 3, 4 and 5. The deepest call adds 5 to its caller’s 4. The middle call adds 9 to the outer 3. The outer call adds 12 to x and returns 12.',
    rule: 'When the call passes &y, draw the next pointer to the current frame’s y.', points: 10
  },
  {
    id: 'p28', ch: 6, topic: 'String length · 문자열 길이',
    prompt: 'Enter the output in the form array size,string length,suffix. Omit quotes.',
    code: `char s[] = "plate";
s[2] = '\\0';
printf("%zu,%zu,%s", sizeof s, strlen(s), s + 3);`,
    answers: ['6,2,te'],
    why: 'The six bytes now hold p, l, NUL, t, e, NUL. The first string ends after two letters. Starting at offset 3 still gives te.',
    rule: 'sizeof an array counts its storage. strlen stops at the first NUL.', points: 10
  },
  {
    id: 'p29', ch: 6, topic: 'String pointer arrays · 문자열 포인터 배열',
    prompt: 'Enter the output in the form character,string,character. Omit quotes.',
    code: `const char *w[] = {"north", "east", "west"};
const char **p = w + 1;
char c = **p++;
printf("%c,%s,%c", c, *p + 1, p[-1][2]);`,
    answers: ['e,est,s'],
    why: 'The old p selects east and its first letter e. After the increment, *p is west. Its suffix at offset 1 is est, and p[-1] returns to east for character 2.',
    rule: 'Advancing p changes the selected string. Advancing *p changes the starting character.', points: 10
  },
  {
    id: 'p30', ch: 6, topic: 'Function pointer arrays · 함수 포인터 배열',
    prompt: 'What is printed? Enter one integer.',
    code: `int twice(int n) { return n * 2; }
int less(int n) { return n - 3; }
// In main
int (*op[2])(int) = {twice, less};
int a[] = {5, 2, 6};
int sum = 0;
for (int i = 0; i < 3; ++i)
    sum += op[i % 2](a[i]);
printf("%d", sum);`,
    answers: ['21'],
    why: 'The selected functions are twice, less and twice. Their results are 10, −1 and 12, which total 21.',
    rule: 'Read op[i](x) in two steps. Select the function pointer, then call it with x.', points: 10
  },

  // Original mock exam, 100 points
  {
    id: 'm1', ch: 4, topic: 'Logical expressions · 논리식',
    prompt: 'Enter the final values in the form x,y,z,r.',
    code: `int x = 1, y = 3, z = 0;
int r = (--x && y++) || (z++ || --y);
printf("%d,%d,%d,%d", x, y, z, r);`,
    answers: ['0,2,1,1'],
    why: 'Decrementing x gives zero, so y++ is skipped. The right group tests the old z of zero, increments z and evaluates --y. The new y is 2, so r is 1.',
    rule: 'Mark each skipped operand before updating any variables inside it.', points: 10
  },
  {
    id: 'm2', ch: 12, topic: 'Fork return values · fork 반환값',
    prompt: 'Start with one process. All fork calls succeed. Enter the counts of A,B,C printed, in that order, separated by commas.',
    code: `pid_t first = fork();
if (first == 0) fork();
pid_t last = fork();
if (last == 0) puts("A");
else if (first == 0) puts("B");
else puts("C");`,
    answers: ['3,2,1'],
    why: 'One original parent and two processes with first equal to zero reach the last fork. Each creates a child printing A. Of the three parents at that fork, two print B and one prints C.',
    rule: 'Label each branch with the saved return values. A successful fork returns zero to the new child.', points: 10
  },
  {
    id: 'm3', ch: 3, topic: 'Cast placement · 형 변환 위치',
    prompt: 'Enter the printed results in the form a,b,c as integers.',
    code: `int x = 11, y = 4;
int a = (int)((double)x / y * 8);
int b = (int)((double)(x / y) * 8);
int c = (int)((double)x / y) * 8 + x % y;
printf("%d,%d,%d", a, b, c);`,
    answers: ['22,16,19'],
    why: 'For a, 2.75 × 8 gives 22. For b, integer division gives 2 before the cast. For c, the cast truncates 2.75 to 2 before multiplication, then the remainder adds 3.',
    rule: 'Locate the first operation that discards a fraction in each expression.', points: 10
  },
  {
    id: 'm4', ch: 4, topic: 'Changing counters · 반복 변수 변경',
    prompt: 'Enter the final values in the form i,s,k.',
    code: `int i, s = 0, k = 0;
for (i = 1; i <= 9; ++i) {
    if (i % 3 == 0) {
        ++i;
        continue;
    }
    s += i;
    ++k;
    if (s > 12) break;
}
printf("%d,%d,%d", i, s, k);`,
    answers: ['8,16,4'],
    why: 'The body adds 1 and 2. At 3 the two increments take i to 5. The same pattern at 6 takes i to 8. The four terms 1, 2, 5 and 8 give 16 and trigger break.',
    rule: 'Write down the next test value separately from the counter value inside the body.', points: 10
  },
  {
    id: 'm5', ch: 5, topic: 'Pointer parameters · 포인터 매개변수',
    prompt: 'After both calls, enter the output in the form a[0],a[1],a[2],r,s.',
    code: `int update(int x, int *p) {
    int old = *p;
    *p += x;
    ++p;
    *p -= old;
    return x + *p;
}
// In main
int a[] = {2, 5, 9};
int r = update(a[1], a);
int s = update(a[0], a + 1);
printf("%d,%d,%d,%d,%d", a[0], a[1], a[2], r, s);`,
    answers: ['7,10,6,8,13'],
    why: 'The first call copies 5, saves 2 and leaves the array at 7,3,9. It returns 5 + 3. The next call copies 7, saves 3 and leaves 7,10,6. It returns 7 + 6.',
    rule: 'Copy the value argument at entry, and carry changes to array elements forward to the next call.', points: 10
  },
  {
    id: 'm6', ch: 5, topic: 'Recursive subarrays · 부분 배열 재귀',
    prompt: 'Enter the three digits printed by fold, then a comma and its integer return value.',
    code: `int fold(const int *p, int n) {
    if (n == 0) return 0;
    int t = fold(p + 1, n - 1);
    printf("%d", *p);
    return 2 * t + *p;
}
// In main
int v[] = {7, 3, 1, 4, 8};
int r = fold(v + 1, 3);
printf(",%d", r);`,
    answers: ['413,21'],
    why: 'The selected elements are 3, 1 and 4. On return the calls print 4, 1 and 3. The return values build from 0 through 4 and 9 to 21.',
    rule: 'Track printed output and returned values in separate columns.', points: 10
  },
  {
    id: 'm7', ch: 5, topic: 'Recursive pointer writes · 재귀와 주소 전달',
    prompt: 'Trace the local y in every call. Enter all printed numbers in order, separated by commas, including the final x and r.',
    code: `int climb(int n, int *p) {
    int y = *p + n;
    if (n == 0) {
        *p += 2;
        return y;
    }
    int t = climb(n - 1, &y);
    *p += n;
    printf("%d,%d,", y, *p);
    return y + t;
}
// In main
int x = 2;
int r = climb(3, &x);
printf("%d,%d", x, r);`,
    answers: ['10,8,8,7,7,5,5,33'],
    why: 'At n = 3, 2, 1, 0 the initial y values are 5, 7, 8, 8. The base raises the caller’s 8 to 10 and returns its own 8. At n = 1 the call prints 10,8 and returns 18. At n = 2 it prints 8,7 and returns 26. At n = 3 it prints 7,5 and returns 33. Only this outer call writes to x.',
    rule: 'Record the exact target of p in each call. After a nested call, reread any local whose address was passed.', points: 20
  },
  {
    id: 'm8', ch: 6, topic: 'String tables · 2차원 문자열 포인터 배열',
    prompt: 'Enter the five printed fields in order, separated by commas. Keep the original case and omit quotes.',
    code: `const char *w[2][3] = {
    {"blue", "gold", "mint"},
    {"rose", "plum", "lime"}
};
const char *(*row)[3] = w;
const char **p = *(row + 1) + 1;
char a = *(*(*row + 2) + 1);
char b = (*++p)[2];
++row;
const char *s = (*row)[0] + 1;
char c = *(*(p - 1) + 3);
const char *t = row[-1][1] + 2;
printf("%c,%c,%s,%c,%s", a, b, s, c, t);`,
    answers: ['i,m,ose,m,ld'],
    why: 'Initially row selects row 0 and p points to the plum slot in row 1. The first expression reads mint[1], giving i. Incrementing p selects lime, whose character 2 is m. After ++row, rose + 1 yields ose. The slot before p holds plum, whose character 3 is m. The previous row holds gold in column 1, giving ld from offset 2.',
    rule: 'Identify the row, then the string slot, then the character offset. %s prints the suffix from that offset.', points: 20
  }
];
