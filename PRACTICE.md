# Forecast practice set

Allow 40 minutes to solve and 10 minutes to review. Write a result and a brief trace for each question. Assume the appropriate headers and surrounding function are present. Questions 1–6 are worth 10 points each, and 7–8 are worth 20 each.

1. Give the final values of x, y, and z after `int x=0,y=3; int z=(x && ++y) || (y-- > 2);`
2. Given `double d=10/4; unsigned k=3;` evaluate `(int)(d*10)` and `(k << 1+1)&15u`.
3. Give the final s after `int s=0; for(int i=0;i<6;i++){if(i==2)i++;s+=i;}`
4. Assume each call succeeds. After `fork(); if(fork()==0)fork();` how many processes reach the next line, and how many are newly created?
5. Given `void step(int *p){(*p)++;p++;*p+=2;}` and `int a[]={3,5,7};`, what is a after `step(a+1);`?
6. Give the character c, the string a, and the string starting at p after `char a[]="code"; char *p=a; char c=*p++; (*p)++;`.
7. Given `int g(int *p,int n){if(!n)return *p; *p+=n; int t=g(p,n-1);return t+*p;}`, give x and r after `int x=1; int r=g(&x,2);`. Draw each call's n and the shared x.
8. Given `const char *m[2][2]={{"sun","map"},{"river","kite"}};`, give the character produced by each of `***m`, `**m[1]`, `(*(*(m+1)+1))[2]`, and `*(m[0][1]+1)`. Write the equivalent row, column, and character index for each.

<details>
<summary>Answer key</summary>

1. x = 0, y = 2, z = 1. The first increment is skipped.
2. 20 and 12. The first division is integer division. The shift count is 2.
3. 13. The added values are 0, 1, 3, 4, and 5.
4. Six processes reach the line, including five newly created children. Four reach the conditional and two take it.
5. 3, 6, 9. Increment the second value, move the local pointer, then update the third.
6. c is 'c', a is "cpde", and p points at "pde".
7. x = 4 and r = 12. The base case returns 4, then the two waiting frames add 4 each.
8. s, r, t, a. The indices are [0][0][0], [1][0][0], [1][1][2], and [0][1][1].

</details>
