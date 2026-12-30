#include <stdio.h>
#include <stdlib.h>
#include <string.h>


int test0(void) {
    printf("Hello, world!\n");
    return 0;
}


int test1(void) {
    int score = 6;
    score = score + 4;
    printf("%d\n", score);
    return 0;
}


int test2(void) {
    int count = 3;
    double length = 2.5;
    double total = count * length;
    printf("%.1f\n", total);
    return 0;
}


int test3(void) {
    int coins = 17;
    printf("%d\n", coins / 5);
    printf("%d\n", coins % 5);
    return 0;
}


int test4(void) {
    int score = 60;
    if (score >= 60) {
        puts("pass");
    } else {
        puts("retry");
    }
    return 0;
}


int test5(void) {
    int hour = 12;
    printf("%d\n", hour >= 9 && hour < 17);
    return 0;
}


int test6(void) {
    for (int i = 0; i < 3; i++) {
        printf("%d\n", i);
    }
    return 0;
}


int test7(void) {
    int n = 3;
    while (n > 0) {
        printf("%d\n", n);
        n -= 1;
    }
    return 0;
}


int test8(void) {
    for (int i = 1; i < 6; i++) {
        if (i == 2) continue;
        if (i == 4) break;
        printf("%d\n", i);
    }
    return 0;
}


int twice(int x) {
    return x * 2;
}

int test9(void) {
    printf("%d\n", twice(4));
    return 0;
}


int test10(void) {
    int a[] = { 8, 5, 9 };
    printf("%d\n", a[1]);
    return 0;
}


int test11(void) {
    int a[] = { 2, 4, 7 };
    int total = 0;
    for (size_t i = 0; i < sizeof a / sizeof a[0]; i++) {
        total += a[i];
    }
    printf("%d\n", total);
    return 0;
}


int test12(void) {
    int n = 7;
    int *p = &n;
    *p = 12;
    printf("%d\n", n);
    return 0;
}


void add_one(int *p) {
    *p += 1;
}

int test13(void) {
    int score = 4;
    add_one(&score);
    printf("%d\n", score);
    return 0;
}



int test14(void) {
    int *p = malloc(2 * sizeof *p);
    if (p == NULL) return 1;
    p[0] = 6;
    p[1] = 9;
    printf("%d\n", p[0] + p[1]);
    free(p);
    return 0;
}



int test15(void) {
    char word[] = "cat";
    printf("%zu\n", strlen(word));
    printf("%zu\n", sizeof word);
    return 0;
}


struct Point16 {
    int x;
    int y;
};

int test16(void) {
    struct Point16 p = { 2, 5 };
    p.x += 3;
    printf("%d\n", p.x + p.y);
    return 0;
}


struct Item17 {
    int id;
    int count;
};

int test17(void) {
    struct Item17 shop[] = {{101, 3}, {102, 8}};
    int total = 0;
    for (size_t i = 0; i < sizeof shop / sizeof shop[0]; ++i) {
        total += shop[i].count;
    }
    printf("%d\n", total);
    return 0;
}


int test18(void) {
    int x = 8;
    int y = 4;
    int temp = x;
    x = y;
    y = temp;
    int result = y - x;
    printf("%d\n", result);
    return 0;
}


int test19(void) {
    int count = 22;
    int result = count % 3;
    printf("%d\n", result);
    return 0;
}


int test20(void) {
    int result = 8;
    result += 2;
    result *= 2;
    printf("%d\n", result);
    return 0;
}


int test21(void) {
    int a[] = { 6, 2, 4, 1, 10 };
    int result = a[0];
    for (int i = 1; i < 5; i++) {
        if (a[i] > result) result = a[i];
    }
    printf("%d\n", result);
    return 0;
}


int test22(void) {
    int a[] = { 7, 2, 3, 1, 10 };
    int x = 10;
    int result = a[x % 5];
    printf("%d\n", result);
    return 0;
}


int test23(void) {
    int x = 11;
    int result = 0;
    while (x > 0) {
        x -= 2;
        result += 1;
    }
    printf("%d\n", result);
    return 0;
}


int test24(void) {
    int result = 0;
    for (int i = 1; i < 9; i++) {
        result += i;
    }
    printf("%d\n", result);
    return 0;
}


int test25(void) {
    int a[] = { 4, 2, 3, 1, 7 };
    int result = 0;
    for (int i = 1; i < 5; i++) {
        result += a[i] - a[i - 1];
    }
    printf("%d\n", result);
    return 0;
}


int test26(void) {
    int x = 72;
    int result = x / 10 + x % 10;
    printf("%d\n", result);
    return 0;
}


int test27(void) {
    int result = 0;
    for (int i = 1; i < 5; i++) {
        if (i % 2 == 0) result += i;
        else result -= i;
    }
    printf("%d\n", result);
    return 0;
}


int test28(void) {
    int a[] = { 8, 2, 2, 1, 10 };
    int result = a[0] + a[4];
    printf("%d\n", result);
    return 0;
}


int test29(void) {
    int result = 0;
    for (int i = 1; i < 7; i++) {
        if (i == 4) continue;
        result += i;
    }
    printf("%d\n", result);
    return 0;
}


int test30(void) {
    int result = 0;
    for (int i = 1; i < 11; i++) {
        if (i >= 3 && i < 10) result += 1;
    }
    printf("%d\n", result);
    return 0;
}


int test31(void) {
    int result = 0;
    for (int i = 1; i < 6; i++) {
        if (i % 2 == 0) result += i;
    }
    printf("%d\n", result);
    return 0;
}


int test32(void) {
    int x = 64;
    int result = x % 10 * 10 + x / 10;
    printf("%d\n", result);
    return 0;
}


int test33(void) {
    int result = 0;
    for (int i = 1; i < 8; i++) {
        if (i == 4) break;
        result = i;
    }
    printf("%d\n", result);
    return 0;
}


int test34(void) {
    int result = 2;
    for (int i = 0; i < 4; i++) {
        result *= 2;
    }
    printf("%d\n", result);
    return 0;
}


int test35(void) {
    int result = 0;
    for (int i = 1; i < 5; i++) {
        result += i * i;
    }
    printf("%d\n", result);
    return 0;
}


int test36(void) {
    int x = 9;
    int y = 3;
    int temp = x;
    x = y;
    y = temp;
    int result = y - x;
    printf("%d\n", result);
    return 0;
}


int test37(void) {
    int count = 9;
    int result = count % 2;
    printf("%d\n", result);
    return 0;
}


int test38(void) {
    int result = 5;
    result += 4;
    result *= 2;
    printf("%d\n", result);
    return 0;
}


int test39(void) {
    int a[] = { 8, 2, 3, 1, 11 };
    int result = a[0];
    for (int i = 1; i < 5; i++) {
        if (a[i] > result) result = a[i];
    }
    printf("%d\n", result);
    return 0;
}


int test40(void) {
    int a[] = { 4, 2, 2, 1, 6 };
    int x = 6;
    int result = a[x % 5];
    printf("%d\n", result);
    return 0;
}


int test41(void) {
    int x = 29;
    int result = 0;
    while (x > 0) {
        x -= 4;
        result += 1;
    }
    printf("%d\n", result);
    return 0;
}


int test42(void) {
    int result = 0;
    for (int i = 1; i < 6; i++) {
        result += i;
    }
    printf("%d\n", result);
    return 0;
}


int test43(void) {
    int a[] = { 6, 2, 2, 1, 8 };
    int result = 0;
    for (int i = 1; i < 5; i++) {
        result += a[i] - a[i - 1];
    }
    printf("%d\n", result);
    return 0;
}


int test44(void) {
    int x = 44;
    int result = x / 10 + x % 10;
    printf("%d\n", result);
    return 0;
}


int test45(void) {
    int result = 0;
    for (int i = 1; i < 7; i++) {
        if (i % 2 == 0) result += i;
        else result -= i;
    }
    printf("%d\n", result);
    return 0;
}


int test46(void) {
    int a[] = { 5, 2, 4, 1, 9 };
    int result = a[0] + a[4];
    printf("%d\n", result);
    return 0;
}


int test47(void) {
    int result = 0;
    for (int i = 1; i < 9; i++) {
        if (i == 3) continue;
        result += i;
    }
    printf("%d\n", result);
    return 0;
}


int test48(void) {
    int result = 0;
    for (int i = 1; i < 7; i++) {
        if (i >= 2 && i < 6) result += 1;
    }
    printf("%d\n", result);
    return 0;
}


int test49(void) {
    int result = 0;
    for (int i = 1; i < 8; i++) {
        if (i % 2 == 0) result += i;
    }
    printf("%d\n", result);
    return 0;
}


int test50(void) {
    int x = 83;
    int result = x % 10 * 10 + x / 10;
    printf("%d\n", result);
    return 0;
}


int test51(void) {
    int result = 0;
    for (int i = 1; i < 9; i++) {
        if (i == 6) break;
        result = i;
    }
    printf("%d\n", result);
    return 0;
}


int test52(void) {
    int result = 4;
    for (int i = 0; i < 4; i++) {
        result *= 2;
    }
    printf("%d\n", result);
    return 0;
}


int test53(void) {
    int result = 0;
    for (int i = 1; i < 4; i++) {
        result += i * i;
    }
    printf("%d\n", result);
    return 0;
}


int test54(void) {
    int x = 10;
    int y = 2;
    int temp = x;
    x = y;
    y = temp;
    int result = y - x;
    printf("%d\n", result);
    return 0;
}


int test55(void) {
    int count = 25;
    int result = count % 4;
    printf("%d\n", result);
    return 0;
}


int test56(void) {
    int result = 7;
    result += 3;
    result *= 2;
    printf("%d\n", result);
    return 0;
}


int test57(void) {
    int a[] = { 5, 2, 2, 1, 7 };
    int result = a[0];
    for (int i = 1; i < 5; i++) {
        if (a[i] > result) result = a[i];
    }
    printf("%d\n", result);
    return 0;
}


int test58(void) {
    int a[] = { 6, 2, 4, 1, 10 };
    int x = 10;
    int result = a[x % 5];
    printf("%d\n", result);
    return 0;
}


int test59(void) {
    int x = 13;
    int result = 0;
    while (x > 0) {
        x -= 3;
        result += 1;
    }
    printf("%d\n", result);
    return 0;
}


int test60(void) {
    int result = 0;
    for (int i = 1; i < 8; i++) {
        result += i;
    }
    printf("%d\n", result);
    return 0;
}


int test61(void) {
    int a[] = { 8, 2, 4, 1, 12 };
    int result = 0;
    for (int i = 1; i < 5; i++) {
        result += a[i] - a[i - 1];
    }
    printf("%d\n", result);
    return 0;
}


int test62(void) {
    int x = 63;
    int result = x / 10 + x % 10;
    printf("%d\n", result);
    return 0;
}


int test63(void) {
    int result = 0;
    for (int i = 1; i < 5; i++) {
        if (i % 2 == 0) result += i;
        else result -= i;
    }
    printf("%d\n", result);
    return 0;
}


int test64(void) {
    int a[] = { 7, 2, 3, 1, 10 };
    int result = a[0] + a[4];
    printf("%d\n", result);
    return 0;
}


int test65(void) {
    int result = 0;
    for (int i = 1; i < 6; i++) {
        if (i == 2) continue;
        result += i;
    }
    printf("%d\n", result);
    return 0;
}


int test66(void) {
    int result = 0;
    for (int i = 1; i < 11; i++) {
        if (i >= 4 && i < 10) result += 1;
    }
    printf("%d\n", result);
    return 0;
}


int test67(void) {
    int result = 0;
    for (int i = 1; i < 5; i++) {
        if (i % 2 == 0) result += i;
    }
    printf("%d\n", result);
    return 0;
}


int test68(void) {
    int x = 72;
    int result = x % 10 * 10 + x / 10;
    printf("%d\n", result);
    return 0;
}


int test69(void) {
    int result = 0;
    for (int i = 1; i < 13; i++) {
        if (i == 8) break;
        result = i;
    }
    printf("%d\n", result);
    return 0;
}


int test70(void) {
    int result = 3;
    for (int i = 0; i < 4; i++) {
        result *= 2;
    }
    printf("%d\n", result);
    return 0;
}


int test71(void) {
    int result = 0;
    for (int i = 1; i < 3; i++) {
        result += i * i;
    }
    printf("%d\n", result);
    return 0;
}


int test72(void) {
    int x = 9;
    int y = 4;
    int temp = x;
    x = y;
    y = temp;
    int result = y - x;
    printf("%d\n", result);
    return 0;
}


int test73(void) {
    int count = 25;
    int result = count % 3;
    printf("%d\n", result);
    return 0;
}


int test74(void) {
    int result = 4;
    result += 2;
    result *= 2;
    printf("%d\n", result);
    return 0;
}


int test75(void) {
    int a[] = { 7, 2, 4, 1, 11 };
    int result = a[0];
    for (int i = 1; i < 5; i++) {
        if (a[i] > result) result = a[i];
    }
    printf("%d\n", result);
    return 0;
}


int test76(void) {
    int a[] = { 8, 2, 3, 1, 11 };
    int x = 11;
    int result = a[x % 5];
    printf("%d\n", result);
    return 0;
}


int test77(void) {
    int x = 13;
    int result = 0;
    while (x > 0) {
        x -= 2;
        result += 1;
    }
    printf("%d\n", result);
    return 0;
}


int test78(void) {
    int result = 0;
    for (int i = 1; i < 5; i++) {
        result += i;
    }
    printf("%d\n", result);
    return 0;
}


int test79(void) {
    int a[] = { 5, 2, 3, 1, 8 };
    int result = 0;
    for (int i = 1; i < 5; i++) {
        result += a[i] - a[i - 1];
    }
    printf("%d\n", result);
    return 0;
}


int test80(void) {
    int x = 82;
    int result = x / 10 + x % 10;
    printf("%d\n", result);
    return 0;
}


int test81(void) {
    int result = 0;
    for (int i = 1; i < 7; i++) {
        if (i % 2 == 0) result += i;
        else result -= i;
    }
    printf("%d\n", result);
    return 0;
}


int test82(void) {
    int a[] = { 4, 2, 2, 1, 6 };
    int result = a[0] + a[4];
    printf("%d\n", result);
    return 0;
}


int test83(void) {
    int result = 0;
    for (int i = 1; i < 8; i++) {
        if (i == 4) continue;
        result += i;
    }
    printf("%d\n", result);
    return 0;
}


int test84(void) {
    int result = 0;
    for (int i = 1; i < 12; i++) {
        if (i >= 3 && i < 11) result += 1;
    }
    printf("%d\n", result);
    return 0;
}


int test85(void) {
    int result = 0;
    for (int i = 1; i < 7; i++) {
        if (i % 2 == 0) result += i;
    }
    printf("%d\n", result);
    return 0;
}


int test86(void) {
    int x = 74;
    int result = x % 10 * 10 + x / 10;
    printf("%d\n", result);
    return 0;
}


int test87(void) {
    int result = 0;
    for (int i = 1; i < 9; i++) {
        if (i == 5) break;
        result = i;
    }
    printf("%d\n", result);
    return 0;
}


int test88(void) {
    int result = 2;
    for (int i = 0; i < 4; i++) {
        result *= 2;
    }
    printf("%d\n", result);
    return 0;
}


int test89(void) {
    int result = 0;
    for (int i = 1; i < 5; i++) {
        result += i * i;
    }
    printf("%d\n", result);
    return 0;
}


int test90(void) {
    int x = 10;
    int y = 3;
    int temp = x;
    x = y;
    y = temp;
    int result = y - x;
    printf("%d\n", result);
    return 0;
}


int test91(void) {
    int count = 11;
    int result = count % 2;
    printf("%d\n", result);
    return 0;
}


int test92(void) {
    int result = 6;
    result += 4;
    result *= 2;
    printf("%d\n", result);
    return 0;
}


int test93(void) {
    int a[] = { 4, 2, 3, 1, 7 };
    int result = a[0];
    for (int i = 1; i < 5; i++) {
        if (a[i] > result) result = a[i];
    }
    printf("%d\n", result);
    return 0;
}


int test94(void) {
    int a[] = { 5, 2, 2, 1, 7 };
    int x = 7;
    int result = a[x % 5];
    printf("%d\n", result);
    return 0;
}


int test95(void) {
    int x = 33;
    int result = 0;
    while (x > 0) {
        x -= 4;
        result += 1;
    }
    printf("%d\n", result);
    return 0;
}


int test96(void) {
    int result = 0;
    for (int i = 1; i < 7; i++) {
        result += i;
    }
    printf("%d\n", result);
    return 0;
}


int test97(void) {
    int a[] = { 7, 2, 2, 1, 9 };
    int result = 0;
    for (int i = 1; i < 5; i++) {
        result += a[i] - a[i - 1];
    }
    printf("%d\n", result);
    return 0;
}


int test98(void) {
    int x = 54;
    int result = x / 10 + x % 10;
    printf("%d\n", result);
    return 0;
}


int test99(void) {
    int result = 0;
    for (int i = 1; i < 9; i++) {
        if (i % 2 == 0) result += i;
        else result -= i;
    }
    printf("%d\n", result);
    return 0;
}


int test100(void) {
    int a[] = { 6, 2, 4, 1, 10 };
    int result = a[0] + a[4];
    printf("%d\n", result);
    return 0;
}


int test101(void) {
    int result = 0;
    for (int i = 1; i < 5; i++) {
        if (i == 3) continue;
        result += i;
    }
    printf("%d\n", result);
    return 0;
}


int test102(void) {
    int result = 0;
    for (int i = 1; i < 8; i++) {
        if (i >= 2 && i < 7) result += 1;
    }
    printf("%d\n", result);
    return 0;
}


int test103(void) {
    int result = 0;
    for (int i = 1; i < 9; i++) {
        if (i % 2 == 0) result += i;
    }
    printf("%d\n", result);
    return 0;
}


int test104(void) {
    int x = 73;
    int result = x % 10 * 10 + x / 10;
    printf("%d\n", result);
    return 0;
}


int test105(void) {
    int result = 0;
    for (int i = 1; i < 10; i++) {
        if (i == 7) break;
        result = i;
    }
    printf("%d\n", result);
    return 0;
}


int test106(void) {
    int result = 4;
    for (int i = 0; i < 4; i++) {
        result *= 2;
    }
    printf("%d\n", result);
    return 0;
}


int test107(void) {
    int result = 0;
    for (int i = 1; i < 4; i++) {
        result += i * i;
    }
    printf("%d\n", result);
    return 0;
}


int test108(void) {
    int x = 6;
    int y = 2;
    int temp = x;
    x = y;
    y = temp;
    int result = y - x;
    printf("%d\n", result);
    return 0;
}


int test109(void) {
    int count = 29;
    int result = count % 4;
    printf("%d\n", result);
    return 0;
}


int test110(void) {
    int result = 8;
    result += 3;
    result *= 2;
    printf("%d\n", result);
    return 0;
}


int test111(void) {
    int a[] = { 6, 2, 2, 1, 8 };
    int result = a[0];
    for (int i = 1; i < 5; i++) {
        if (a[i] > result) result = a[i];
    }
    printf("%d\n", result);
    return 0;
}


int test112(void) {
    int a[] = { 7, 2, 4, 1, 11 };
    int x = 11;
    int result = a[x % 5];
    printf("%d\n", result);
    return 0;
}


int test113(void) {
    int x = 16;
    int result = 0;
    while (x > 0) {
        x -= 3;
        result += 1;
    }
    printf("%d\n", result);
    return 0;
}


int test114(void) {
    int result = 0;
    for (int i = 1; i < 9; i++) {
        result += i;
    }
    printf("%d\n", result);
    return 0;
}


int test115(void) {
    int a[] = { 4, 2, 4, 1, 8 };
    int result = 0;
    for (int i = 1; i < 5; i++) {
        result += a[i] - a[i - 1];
    }
    printf("%d\n", result);
    return 0;
}


int test116(void) {
    int x = 73;
    int result = x / 10 + x % 10;
    printf("%d\n", result);
    return 0;
}


int test117(void) {
    int result = 0;
    for (int i = 1; i < 5; i++) {
        if (i % 2 == 0) result += i;
        else result -= i;
    }
    printf("%d\n", result);
    return 0;
}


int test118(void) {
    int a[] = { 8, 2, 3, 1, 11 };
    int result = a[0] + a[4];
    printf("%d\n", result);
    return 0;
}


int test119(void) {
    int result = 0;
    for (int i = 1; i < 7; i++) {
        if (i == 2) continue;
        result += i;
    }
    printf("%d\n", result);
    return 0;
}


int test120(void) {
    int result = 0;
    for (int i = 1; i < 12; i++) {
        if (i >= 4 && i < 11) result += 1;
    }
    printf("%d\n", result);
    return 0;
}


int test121(void) {
    int result = 0;
    for (int i = 1; i < 6; i++) {
        if (i % 2 == 0) result += i;
    }
    printf("%d\n", result);
    return 0;
}


int test122(void) {
    int x = 82;
    int result = x % 10 * 10 + x / 10;
    printf("%d\n", result);
    return 0;
}


int test123(void) {
    int result = 0;
    for (int i = 1; i < 9; i++) {
        if (i == 4) break;
        result = i;
    }
    printf("%d\n", result);
    return 0;
}


int test124(void) {
    int result = 3;
    for (int i = 0; i < 4; i++) {
        result *= 2;
    }
    printf("%d\n", result);
    return 0;
}


int test125(void) {
    int result = 0;
    for (int i = 1; i < 3; i++) {
        result += i * i;
    }
    printf("%d\n", result);
    return 0;
}


int test126(void) {
    int x = 10;
    int y = 4;
    int temp = x;
    x = y;
    y = temp;
    int result = y - x;
    printf("%d\n", result);
    return 0;
}


int test127(void) {
    int count = 13;
    int result = count % 3;
    printf("%d\n", result);
    return 0;
}


int test128(void) {
    int result = 5;
    result += 2;
    result *= 2;
    printf("%d\n", result);
    return 0;
}


int test129(void) {
    int a[] = { 8, 2, 4, 1, 12 };
    int result = a[0];
    for (int i = 1; i < 5; i++) {
        if (a[i] > result) result = a[i];
    }
    printf("%d\n", result);
    return 0;
}


int test130(void) {
    int a[] = { 4, 2, 3, 1, 7 };
    int x = 7;
    int result = a[x % 5];
    printf("%d\n", result);
    return 0;
}


int test131(void) {
    int x = 15;
    int result = 0;
    while (x > 0) {
        x -= 2;
        result += 1;
    }
    printf("%d\n", result);
    return 0;
}


int test132(void) {
    int result = 0;
    for (int i = 1; i < 6; i++) {
        result += i;
    }
    printf("%d\n", result);
    return 0;
}


int test133(void) {
    int a[] = { 6, 2, 3, 1, 9 };
    int result = 0;
    for (int i = 1; i < 5; i++) {
        result += a[i] - a[i - 1];
    }
    printf("%d\n", result);
    return 0;
}


int test134(void) {
    int x = 42;
    int result = x / 10 + x % 10;
    printf("%d\n", result);
    return 0;
}


int test135(void) {
    int result = 0;
    for (int i = 1; i < 7; i++) {
        if (i % 2 == 0) result += i;
        else result -= i;
    }
    printf("%d\n", result);
    return 0;
}


int test136(void) {
    int a[] = { 5, 2, 2, 1, 7 };
    int result = a[0] + a[4];
    printf("%d\n", result);
    return 0;
}


int test137(void) {
    int result = 0;
    for (int i = 1; i < 9; i++) {
        if (i == 4) continue;
        result += i;
    }
    printf("%d\n", result);
    return 0;
}


int test138(void) {
    int result = 0;
    for (int i = 1; i < 8; i++) {
        if (i >= 3 && i < 7) result += 1;
    }
    printf("%d\n", result);
    return 0;
}


int test139(void) {
    int result = 0;
    for (int i = 1; i < 8; i++) {
        if (i % 2 == 0) result += i;
    }
    printf("%d\n", result);
    return 0;
}


int test140(void) {
    int x = 84;
    int result = x % 10 * 10 + x / 10;
    printf("%d\n", result);
    return 0;
}


int test141(void) {
    int result = 0;
    for (int i = 1; i < 10; i++) {
        if (i == 6) break;
        result = i;
    }
    printf("%d\n", result);
    return 0;
}


int test142(void) {
    int result = 2;
    for (int i = 0; i < 4; i++) {
        result *= 2;
    }
    printf("%d\n", result);
    return 0;
}


int test143(void) {
    int result = 0;
    for (int i = 1; i < 5; i++) {
        result += i * i;
    }
    printf("%d\n", result);
    return 0;
}


int test144(void) {
    int x = 11;
    int y = 3;
    int temp = x;
    x = y;
    y = temp;
    int result = y - x;
    printf("%d\n", result);
    return 0;
}


int test145(void) {
    int count = 13;
    int result = count % 2;
    printf("%d\n", result);
    return 0;
}


int test146(void) {
    int result = 7;
    result += 4;
    result *= 2;
    printf("%d\n", result);
    return 0;
}


int test147(void) {
    int a[] = { 5, 2, 3, 1, 8 };
    int result = a[0];
    for (int i = 1; i < 5; i++) {
        if (a[i] > result) result = a[i];
    }
    printf("%d\n", result);
    return 0;
}


int test148(void) {
    int a[] = { 6, 2, 2, 1, 8 };
    int x = 8;
    int result = a[x % 5];
    printf("%d\n", result);
    return 0;
}


int test149(void) {
    int x = 17;
    int result = 0;
    while (x > 0) {
        x -= 4;
        result += 1;
    }
    printf("%d\n", result);
    return 0;
}


int test150(void) {
    int result = 0;
    for (int i = 1; i < 8; i++) {
        result += i;
    }
    printf("%d\n", result);
    return 0;
}


int test151(void) {
    int a[] = { 8, 2, 2, 1, 10 };
    int result = 0;
    for (int i = 1; i < 5; i++) {
        result += a[i] - a[i - 1];
    }
    printf("%d\n", result);
    return 0;
}


int test152(void) {
    int x = 64;
    int result = x / 10 + x % 10;
    printf("%d\n", result);
    return 0;
}


int test153(void) {
    int result = 0;
    for (int i = 1; i < 5; i++) {
        if (i % 2 == 0) result += i;
        else result -= i;
    }
    printf("%d\n", result);
    return 0;
}


int test154(void) {
    int a[] = { 7, 2, 4, 1, 11 };
    int result = a[0] + a[4];
    printf("%d\n", result);
    return 0;
}


int test155(void) {
    int result = 0;
    for (int i = 1; i < 6; i++) {
        if (i == 3) continue;
        result += i;
    }
    printf("%d\n", result);
    return 0;
}


int test156(void) {
    int result = 0;
    for (int i = 1; i < 9; i++) {
        if (i >= 2 && i < 8) result += 1;
    }
    printf("%d\n", result);
    return 0;
}


int test157(void) {
    int result = 0;
    for (int i = 1; i < 5; i++) {
        if (i % 2 == 0) result += i;
    }
    printf("%d\n", result);
    return 0;
}


int test158(void) {
    int x = 83;
    int result = x % 10 * 10 + x / 10;
    printf("%d\n", result);
    return 0;
}


int test159(void) {
    int result = 0;
    for (int i = 1; i < 11; i++) {
        if (i == 8) break;
        result = i;
    }
    printf("%d\n", result);
    return 0;
}


int test160(void) {
    int result = 4;
    for (int i = 0; i < 4; i++) {
        result *= 2;
    }
    printf("%d\n", result);
    return 0;
}


int test161(void) {
    int result = 0;
    for (int i = 1; i < 4; i++) {
        result += i * i;
    }
    printf("%d\n", result);
    return 0;
}


int test162(void) {
    int x = 7;
    int y = 2;
    int temp = x;
    x = y;
    y = temp;
    int result = y - x;
    printf("%d\n", result);
    return 0;
}


int test163(void) {
    int count = 33;
    int result = count % 4;
    printf("%d\n", result);
    return 0;
}


int test164(void) {
    int result = 4;
    result += 3;
    result *= 2;
    printf("%d\n", result);
    return 0;
}


int test165(void) {
    int a[] = { 7, 2, 2, 1, 9 };
    int result = a[0];
    for (int i = 1; i < 5; i++) {
        if (a[i] > result) result = a[i];
    }
    printf("%d\n", result);
    return 0;
}


int test166(void) {
    int a[] = { 8, 2, 4, 1, 12 };
    int x = 12;
    int result = a[x % 5];
    printf("%d\n", result);
    return 0;
}


int test167(void) {
    int x = 19;
    int result = 0;
    while (x > 0) {
        x -= 3;
        result += 1;
    }
    printf("%d\n", result);
    return 0;
}


int test168(void) {
    int result = 0;
    for (int i = 1; i < 5; i++) {
        result += i;
    }
    printf("%d\n", result);
    return 0;
}


int test169(void) {
    int a[] = { 5, 2, 4, 1, 9 };
    int result = 0;
    for (int i = 1; i < 5; i++) {
        result += a[i] - a[i - 1];
    }
    printf("%d\n", result);
    return 0;
}


int test170(void) {
    int x = 83;
    int result = x / 10 + x % 10;
    printf("%d\n", result);
    return 0;
}


int test171(void) {
    int result = 0;
    for (int i = 1; i < 7; i++) {
        if (i % 2 == 0) result += i;
        else result -= i;
    }
    printf("%d\n", result);
    return 0;
}


int test172(void) {
    int a[] = { 4, 2, 3, 1, 7 };
    int result = a[0] + a[4];
    printf("%d\n", result);
    return 0;
}


int test173(void) {
    int result = 0;
    for (int i = 1; i < 8; i++) {
        if (i == 2) continue;
        result += i;
    }
    printf("%d\n", result);
    return 0;
}


int test174(void) {
    int result = 0;
    for (int i = 1; i < 13; i++) {
        if (i >= 4 && i < 12) result += 1;
    }
    printf("%d\n", result);
    return 0;
}


int test175(void) {
    int result = 0;
    for (int i = 1; i < 7; i++) {
        if (i % 2 == 0) result += i;
    }
    printf("%d\n", result);
    return 0;
}


int test176(void) {
    int x = 92;
    int result = x % 10 * 10 + x / 10;
    printf("%d\n", result);
    return 0;
}


int test177(void) {
    int result = 0;
    for (int i = 1; i < 10; i++) {
        if (i == 5) break;
        result = i;
    }
    printf("%d\n", result);
    return 0;
}


int test178(void) {
    int result = 3;
    for (int i = 0; i < 4; i++) {
        result *= 2;
    }
    printf("%d\n", result);
    return 0;
}


int test179(void) {
    int result = 0;
    for (int i = 1; i < 3; i++) {
        result += i * i;
    }
    printf("%d\n", result);
    return 0;
}


int test180(void) {
    int x = 11;
    int y = 4;
    int temp = x;
    x = y;
    y = temp;
    int result = y - x;
    printf("%d\n", result);
    return 0;
}


int test181(void) {
    int count = 16;
    int result = count % 3;
    printf("%d\n", result);
    return 0;
}


int test182(void) {
    int result = 6;
    result += 2;
    result *= 2;
    printf("%d\n", result);
    return 0;
}


int test183(void) {
    int a[] = { 4, 2, 4, 1, 8 };
    int result = a[0];
    for (int i = 1; i < 5; i++) {
        if (a[i] > result) result = a[i];
    }
    printf("%d\n", result);
    return 0;
}


int test184(void) {
    int a[] = { 5, 2, 3, 1, 8 };
    int x = 8;
    int result = a[x % 5];
    printf("%d\n", result);
    return 0;
}


int test185(void) {
    int x = 17;
    int result = 0;
    while (x > 0) {
        x -= 2;
        result += 1;
    }
    printf("%d\n", result);
    return 0;
}


int test186(void) {
    int result = 0;
    for (int i = 1; i < 7; i++) {
        result += i;
    }
    printf("%d\n", result);
    return 0;
}


int test187(void) {
    int a[] = { 7, 2, 3, 1, 10 };
    int result = 0;
    for (int i = 1; i < 5; i++) {
        result += a[i] - a[i - 1];
    }
    printf("%d\n", result);
    return 0;
}


int test188(void) {
    int x = 52;
    int result = x / 10 + x % 10;
    printf("%d\n", result);
    return 0;
}


int test189(void) {
    int result = 0;
    for (int i = 1; i < 9; i++) {
        if (i % 2 == 0) result += i;
        else result -= i;
    }
    printf("%d\n", result);
    return 0;
}


int test190(void) {
    int a[] = { 6, 2, 2, 1, 8 };
    int result = a[0] + a[4];
    printf("%d\n", result);
    return 0;
}


int test191(void) {
    int result = 0;
    for (int i = 1; i < 5; i++) {
        if (i == 4) continue;
        result += i;
    }
    printf("%d\n", result);
    return 0;
}


int test192(void) {
    int result = 0;
    for (int i = 1; i < 9; i++) {
        if (i >= 3 && i < 8) result += 1;
    }
    printf("%d\n", result);
    return 0;
}


int test193(void) {
    int result = 0;
    for (int i = 1; i < 9; i++) {
        if (i % 2 == 0) result += i;
    }
    printf("%d\n", result);
    return 0;
}


int test194(void) {
    int x = 84;
    int result = x % 10 * 10 + x / 10;
    printf("%d\n", result);
    return 0;
}


int test195(void) {
    int result = 0;
    for (int i = 1; i < 11; i++) {
        if (i == 7) break;
        result = i;
    }
    printf("%d\n", result);
    return 0;
}


int test196(void) {
    int result = 2;
    for (int i = 0; i < 4; i++) {
        result *= 2;
    }
    printf("%d\n", result);
    return 0;
}


int test197(void) {
    int result = 0;
    for (int i = 1; i < 5; i++) {
        result += i * i;
    }
    printf("%d\n", result);
    return 0;
}


int test198(void) {
    int x = 7;
    int y = 3;
    int temp = x;
    x = y;
    y = temp;
    int result = y - x;
    printf("%d\n", result);
    return 0;
}


int test199(void) {
    int count = 15;
    int result = count % 2;
    printf("%d\n", result);
    return 0;
}


int test200(void) {
    int result = 8;
    result += 4;
    result *= 2;
    printf("%d\n", result);
    return 0;
}


int test201(void) {
    int a[] = { 6, 2, 3, 1, 9 };
    int result = a[0];
    for (int i = 1; i < 5; i++) {
        if (a[i] > result) result = a[i];
    }
    printf("%d\n", result);
    return 0;
}


int test202(void) {
    int a[] = { 7, 2, 2, 1, 9 };
    int x = 9;
    int result = a[x % 5];
    printf("%d\n", result);
    return 0;
}


int test203(void) {
    int x = 21;
    int result = 0;
    while (x > 0) {
        x -= 4;
        result += 1;
    }
    printf("%d\n", result);
    return 0;
}


int test204(void) {
    int result = 0;
    for (int i = 1; i < 9; i++) {
        result += i;
    }
    printf("%d\n", result);
    return 0;
}


int test205(void) {
    int a[] = { 4, 2, 2, 1, 6 };
    int result = 0;
    for (int i = 1; i < 5; i++) {
        result += a[i] - a[i - 1];
    }
    printf("%d\n", result);
    return 0;
}


int test206(void) {
    int x = 74;
    int result = x / 10 + x % 10;
    printf("%d\n", result);
    return 0;
}


int test207(void) {
    int result = 0;
    for (int i = 1; i < 5; i++) {
        if (i % 2 == 0) result += i;
        else result -= i;
    }
    printf("%d\n", result);
    return 0;
}


int test208(void) {
    int a[] = { 8, 2, 4, 1, 12 };
    int result = a[0] + a[4];
    printf("%d\n", result);
    return 0;
}


int test209(void) {
    int result = 0;
    for (int i = 1; i < 7; i++) {
        if (i == 3) continue;
        result += i;
    }
    printf("%d\n", result);
    return 0;
}


int test210(void) {
    int result = 0;
    for (int i = 1; i < 10; i++) {
        if (i >= 2 && i < 9) result += 1;
    }
    printf("%d\n", result);
    return 0;
}


int test211(void) {
    int result = 0;
    for (int i = 1; i < 6; i++) {
        if (i % 2 == 0) result += i;
    }
    printf("%d\n", result);
    return 0;
}


int test212(void) {
    int x = 93;
    int result = x % 10 * 10 + x / 10;
    printf("%d\n", result);
    return 0;
}


int test213(void) {
    int result = 0;
    for (int i = 1; i < 7; i++) {
        if (i == 4) break;
        result = i;
    }
    printf("%d\n", result);
    return 0;
}


int test214(void) {
    int result = 4;
    for (int i = 0; i < 4; i++) {
        result *= 2;
    }
    printf("%d\n", result);
    return 0;
}


int test215(void) {
    int result = 0;
    for (int i = 1; i < 4; i++) {
        result += i * i;
    }
    printf("%d\n", result);
    return 0;
}


int test216(void) {
    int x = 8;
    int y = 2;
    int temp = x;
    x = y;
    y = temp;
    int result = y - x;
    printf("%d\n", result);
    return 0;
}


int test217(void) {
    int count = 17;
    int result = count % 4;
    printf("%d\n", result);
    return 0;
}


int test218(void) {
    int result = 5;
    result += 3;
    result *= 2;
    printf("%d\n", result);
    return 0;
}


int test219(void) {
    int a[] = { 8, 2, 2, 1, 10 };
    int result = a[0];
    for (int i = 1; i < 5; i++) {
        if (a[i] > result) result = a[i];
    }
    printf("%d\n", result);
    return 0;
}


int test220(void) {
    int a[] = { 4, 2, 4, 1, 8 };
    int x = 8;
    int result = a[x % 5];
    printf("%d\n", result);
    return 0;
}


int test221(void) {
    int x = 22;
    int result = 0;
    while (x > 0) {
        x -= 3;
        result += 1;
    }
    printf("%d\n", result);
    return 0;
}


int test222(void) {
    int result = 0;
    for (int i = 1; i < 6; i++) {
        result += i;
    }
    printf("%d\n", result);
    return 0;
}


int test223(void) {
    int a[] = { 6, 2, 4, 1, 10 };
    int result = 0;
    for (int i = 1; i < 5; i++) {
        result += a[i] - a[i - 1];
    }
    printf("%d\n", result);
    return 0;
}


int test224(void) {
    int x = 43;
    int result = x / 10 + x % 10;
    printf("%d\n", result);
    return 0;
}


int test225(void) {
    int result = 0;
    for (int i = 1; i < 7; i++) {
        if (i % 2 == 0) result += i;
        else result -= i;
    }
    printf("%d\n", result);
    return 0;
}


int test226(void) {
    int a[] = { 5, 2, 3, 1, 8 };
    int result = a[0] + a[4];
    printf("%d\n", result);
    return 0;
}


int test227(void) {
    int result = 0;
    for (int i = 1; i < 9; i++) {
        if (i == 2) continue;
        result += i;
    }
    printf("%d\n", result);
    return 0;
}


int test228(void) {
    int result = 0;
    for (int i = 1; i < 9; i++) {
        if (i >= 4 && i < 8) result += 1;
    }
    printf("%d\n", result);
    return 0;
}


int test229(void) {
    int result = 0;
    for (int i = 1; i < 8; i++) {
        if (i % 2 == 0) result += i;
    }
    printf("%d\n", result);
    return 0;
}


int test230(void) {
    int x = 82;
    int result = x % 10 * 10 + x / 10;
    printf("%d\n", result);
    return 0;
}


int test231(void) {
    int result = 0;
    for (int i = 1; i < 11; i++) {
        if (i == 6) break;
        result = i;
    }
    printf("%d\n", result);
    return 0;
}


int test232(void) {
    int result = 3;
    for (int i = 0; i < 4; i++) {
        result *= 2;
    }
    printf("%d\n", result);
    return 0;
}


int test233(void) {
    int result = 0;
    for (int i = 1; i < 3; i++) {
        result += i * i;
    }
    printf("%d\n", result);
    return 0;
}


int test234(void) {
    int x = 12;
    int y = 4;
    int temp = x;
    x = y;
    y = temp;
    int result = y - x;
    printf("%d\n", result);
    return 0;
}


int test235(void) {
    int count = 19;
    int result = count % 3;
    printf("%d\n", result);
    return 0;
}


int test236(void) {
    int result = 7;
    result += 2;
    result *= 2;
    printf("%d\n", result);
    return 0;
}


int test237(void) {
    int a[] = { 5, 2, 4, 1, 9 };
    int result = a[0];
    for (int i = 1; i < 5; i++) {
        if (a[i] > result) result = a[i];
    }
    printf("%d\n", result);
    return 0;
}


int test238(void) {
    int a[] = { 6, 2, 3, 1, 9 };
    int x = 9;
    int result = a[x % 5];
    printf("%d\n", result);
    return 0;
}


int test239(void) {
    int x = 9;
    int result = 0;
    while (x > 0) {
        x -= 2;
        result += 1;
    }
    printf("%d\n", result);
    return 0;
}


int test240(void) {
    int result = 0;
    for (int i = 1; i < 8; i++) {
        result += i;
    }
    printf("%d\n", result);
    return 0;
}


int test241(void) {
    int a[] = { 8, 2, 3, 1, 11 };
    int result = 0;
    for (int i = 1; i < 5; i++) {
        result += a[i] - a[i - 1];
    }
    printf("%d\n", result);
    return 0;
}


int test242(void) {
    int x = 62;
    int result = x / 10 + x % 10;
    printf("%d\n", result);
    return 0;
}


int test243(void) {
    int result = 0;
    for (int i = 1; i < 5; i++) {
        if (i % 2 == 0) result += i;
        else result -= i;
    }
    printf("%d\n", result);
    return 0;
}


int test244(void) {
    int a[] = { 7, 2, 2, 1, 9 };
    int result = a[0] + a[4];
    printf("%d\n", result);
    return 0;
}


int test245(void) {
    int result = 0;
    for (int i = 1; i < 6; i++) {
        if (i == 4) continue;
        result += i;
    }
    printf("%d\n", result);
    return 0;
}


int test246(void) {
    int result = 0;
    for (int i = 1; i < 10; i++) {
        if (i >= 3 && i < 9) result += 1;
    }
    printf("%d\n", result);
    return 0;
}


int test247(void) {
    int result = 0;
    for (int i = 1; i < 5; i++) {
        if (i % 2 == 0) result += i;
    }
    printf("%d\n", result);
    return 0;
}


int test248(void) {
    int x = 94;
    int result = x % 10 * 10 + x / 10;
    printf("%d\n", result);
    return 0;
}


int test249(void) {
    int result = 0;
    for (int i = 1; i < 12; i++) {
        if (i == 8) break;
        result = i;
    }
    printf("%d\n", result);
    return 0;
}


int test250(void) {
    int result = 2;
    for (int i = 0; i < 4; i++) {
        result *= 2;
    }
    printf("%d\n", result);
    return 0;
}


int test251(void) {
    int result = 0;
    for (int i = 1; i < 5; i++) {
        result += i * i;
    }
    printf("%d\n", result);
    return 0;
}


int test252(void) {
    int x = 8;
    int y = 3;
    int temp = x;
    x = y;
    y = temp;
    int result = y - x;
    printf("%d\n", result);
    return 0;
}


int test253(void) {
    int count = 17;
    int result = count % 2;
    printf("%d\n", result);
    return 0;
}


int test254(void) {
    int result = 4;
    result += 4;
    result *= 2;
    printf("%d\n", result);
    return 0;
}


int test255(void) {
    int a[] = { 7, 2, 3, 1, 10 };
    int result = a[0];
    for (int i = 1; i < 5; i++) {
        if (a[i] > result) result = a[i];
    }
    printf("%d\n", result);
    return 0;
}


int test256(void) {
    int a[] = { 8, 2, 2, 1, 10 };
    int x = 10;
    int result = a[x % 5];
    printf("%d\n", result);
    return 0;
}


int test257(void) {
    int x = 25;
    int result = 0;
    while (x > 0) {
        x -= 4;
        result += 1;
    }
    printf("%d\n", result);
    return 0;
}


int test258(void) {
    int result = 0;
    for (int i = 1; i < 5; i++) {
        result += i;
    }
    printf("%d\n", result);
    return 0;
}


int test259(void) {
    int a[] = { 5, 2, 2, 1, 7 };
    int result = 0;
    for (int i = 1; i < 5; i++) {
        result += a[i] - a[i - 1];
    }
    printf("%d\n", result);
    return 0;
}


int test260(void) {
    int x = 84;
    int result = x / 10 + x % 10;
    printf("%d\n", result);
    return 0;
}


int test261(void) {
    int result = 0;
    for (int i = 1; i < 7; i++) {
        if (i % 2 == 0) result += i;
        else result -= i;
    }
    printf("%d\n", result);
    return 0;
}


int test262(void) {
    int a[] = { 4, 2, 4, 1, 8 };
    int result = a[0] + a[4];
    printf("%d\n", result);
    return 0;
}


int test263(void) {
    int result = 0;
    for (int i = 1; i < 8; i++) {
        if (i == 3) continue;
        result += i;
    }
    printf("%d\n", result);
    return 0;
}


int test264(void) {
    int result = 0;
    for (int i = 1; i < 11; i++) {
        if (i >= 2 && i < 10) result += 1;
    }
    printf("%d\n", result);
    return 0;
}


int test265(void) {
    int result = 0;
    for (int i = 1; i < 7; i++) {
        if (i % 2 == 0) result += i;
    }
    printf("%d\n", result);
    return 0;
}


int test266(void) {
    int x = 73;
    int result = x % 10 * 10 + x / 10;
    printf("%d\n", result);
    return 0;
}


int test267(void) {
    int result = 0;
    for (int i = 1; i < 8; i++) {
        if (i == 5) break;
        result = i;
    }
    printf("%d\n", result);
    return 0;
}


int test268(void) {
    int result = 4;
    for (int i = 0; i < 4; i++) {
        result *= 2;
    }
    printf("%d\n", result);
    return 0;
}


int test269(void) {
    int result = 0;
    for (int i = 1; i < 4; i++) {
        result += i * i;
    }
    printf("%d\n", result);
    return 0;
}


int test270(void) {
    int x = 9;
    int y = 2;
    int temp = x;
    x = y;
    y = temp;
    int result = y - x;
    printf("%d\n", result);
    return 0;
}


int test271(void) {
    int count = 21;
    int result = count % 4;
    printf("%d\n", result);
    return 0;
}


int test272(void) {
    int result = 6;
    result += 3;
    result *= 2;
    printf("%d\n", result);
    return 0;
}


int test273(void) {
    int a[] = { 4, 2, 2, 1, 6 };
    int result = a[0];
    for (int i = 1; i < 5; i++) {
        if (a[i] > result) result = a[i];
    }
    printf("%d\n", result);
    return 0;
}


int test274(void) {
    int a[] = { 5, 2, 4, 1, 9 };
    int x = 9;
    int result = a[x % 5];
    printf("%d\n", result);
    return 0;
}


int test275(void) {
    int x = 25;
    int result = 0;
    while (x > 0) {
        x -= 3;
        result += 1;
    }
    printf("%d\n", result);
    return 0;
}


int test276(void) {
    int result = 0;
    for (int i = 1; i < 7; i++) {
        result += i;
    }
    printf("%d\n", result);
    return 0;
}


int test277(void) {
    int a[] = { 7, 2, 4, 1, 11 };
    int result = 0;
    for (int i = 1; i < 5; i++) {
        result += a[i] - a[i - 1];
    }
    printf("%d\n", result);
    return 0;
}


int test278(void) {
    int x = 53;
    int result = x / 10 + x % 10;
    printf("%d\n", result);
    return 0;
}


int test279(void) {
    int result = 0;
    for (int i = 1; i < 9; i++) {
        if (i % 2 == 0) result += i;
        else result -= i;
    }
    printf("%d\n", result);
    return 0;
}


int test280(void) {
    int a[] = { 6, 2, 3, 1, 9 };
    int result = a[0] + a[4];
    printf("%d\n", result);
    return 0;
}


int test281(void) {
    int result = 0;
    for (int i = 1; i < 5; i++) {
        if (i == 2) continue;
        result += i;
    }
    printf("%d\n", result);
    return 0;
}


int test282(void) {
    int result = 0;
    for (int i = 1; i < 10; i++) {
        if (i >= 4 && i < 9) result += 1;
    }
    printf("%d\n", result);
    return 0;
}


int test283(void) {
    int result = 0;
    for (int i = 1; i < 9; i++) {
        if (i % 2 == 0) result += i;
    }
    printf("%d\n", result);
    return 0;
}


int test284(void) {
    int x = 62;
    int result = x % 10 * 10 + x / 10;
    printf("%d\n", result);
    return 0;
}


int test285(void) {
    int result = 0;
    for (int i = 1; i < 12; i++) {
        if (i == 7) break;
        result = i;
    }
    printf("%d\n", result);
    return 0;
}


int test286(void) {
    int result = 3;
    for (int i = 0; i < 4; i++) {
        result *= 2;
    }
    printf("%d\n", result);
    return 0;
}


int test287(void) {
    int result = 0;
    for (int i = 1; i < 3; i++) {
        result += i * i;
    }
    printf("%d\n", result);
    return 0;
}
int main(void) {
if(test0()) return 1;
if(test1()) return 1;
if(test2()) return 1;
if(test3()) return 1;
if(test4()) return 1;
if(test5()) return 1;
if(test6()) return 1;
if(test7()) return 1;
if(test8()) return 1;
if(test9()) return 1;
if(test10()) return 1;
if(test11()) return 1;
if(test12()) return 1;
if(test13()) return 1;
if(test14()) return 1;
if(test15()) return 1;
if(test16()) return 1;
if(test17()) return 1;
if(test18()) return 1;
if(test19()) return 1;
if(test20()) return 1;
if(test21()) return 1;
if(test22()) return 1;
if(test23()) return 1;
if(test24()) return 1;
if(test25()) return 1;
if(test26()) return 1;
if(test27()) return 1;
if(test28()) return 1;
if(test29()) return 1;
if(test30()) return 1;
if(test31()) return 1;
if(test32()) return 1;
if(test33()) return 1;
if(test34()) return 1;
if(test35()) return 1;
if(test36()) return 1;
if(test37()) return 1;
if(test38()) return 1;
if(test39()) return 1;
if(test40()) return 1;
if(test41()) return 1;
if(test42()) return 1;
if(test43()) return 1;
if(test44()) return 1;
if(test45()) return 1;
if(test46()) return 1;
if(test47()) return 1;
if(test48()) return 1;
if(test49()) return 1;
if(test50()) return 1;
if(test51()) return 1;
if(test52()) return 1;
if(test53()) return 1;
if(test54()) return 1;
if(test55()) return 1;
if(test56()) return 1;
if(test57()) return 1;
if(test58()) return 1;
if(test59()) return 1;
if(test60()) return 1;
if(test61()) return 1;
if(test62()) return 1;
if(test63()) return 1;
if(test64()) return 1;
if(test65()) return 1;
if(test66()) return 1;
if(test67()) return 1;
if(test68()) return 1;
if(test69()) return 1;
if(test70()) return 1;
if(test71()) return 1;
if(test72()) return 1;
if(test73()) return 1;
if(test74()) return 1;
if(test75()) return 1;
if(test76()) return 1;
if(test77()) return 1;
if(test78()) return 1;
if(test79()) return 1;
if(test80()) return 1;
if(test81()) return 1;
if(test82()) return 1;
if(test83()) return 1;
if(test84()) return 1;
if(test85()) return 1;
if(test86()) return 1;
if(test87()) return 1;
if(test88()) return 1;
if(test89()) return 1;
if(test90()) return 1;
if(test91()) return 1;
if(test92()) return 1;
if(test93()) return 1;
if(test94()) return 1;
if(test95()) return 1;
if(test96()) return 1;
if(test97()) return 1;
if(test98()) return 1;
if(test99()) return 1;
if(test100()) return 1;
if(test101()) return 1;
if(test102()) return 1;
if(test103()) return 1;
if(test104()) return 1;
if(test105()) return 1;
if(test106()) return 1;
if(test107()) return 1;
if(test108()) return 1;
if(test109()) return 1;
if(test110()) return 1;
if(test111()) return 1;
if(test112()) return 1;
if(test113()) return 1;
if(test114()) return 1;
if(test115()) return 1;
if(test116()) return 1;
if(test117()) return 1;
if(test118()) return 1;
if(test119()) return 1;
if(test120()) return 1;
if(test121()) return 1;
if(test122()) return 1;
if(test123()) return 1;
if(test124()) return 1;
if(test125()) return 1;
if(test126()) return 1;
if(test127()) return 1;
if(test128()) return 1;
if(test129()) return 1;
if(test130()) return 1;
if(test131()) return 1;
if(test132()) return 1;
if(test133()) return 1;
if(test134()) return 1;
if(test135()) return 1;
if(test136()) return 1;
if(test137()) return 1;
if(test138()) return 1;
if(test139()) return 1;
if(test140()) return 1;
if(test141()) return 1;
if(test142()) return 1;
if(test143()) return 1;
if(test144()) return 1;
if(test145()) return 1;
if(test146()) return 1;
if(test147()) return 1;
if(test148()) return 1;
if(test149()) return 1;
if(test150()) return 1;
if(test151()) return 1;
if(test152()) return 1;
if(test153()) return 1;
if(test154()) return 1;
if(test155()) return 1;
if(test156()) return 1;
if(test157()) return 1;
if(test158()) return 1;
if(test159()) return 1;
if(test160()) return 1;
if(test161()) return 1;
if(test162()) return 1;
if(test163()) return 1;
if(test164()) return 1;
if(test165()) return 1;
if(test166()) return 1;
if(test167()) return 1;
if(test168()) return 1;
if(test169()) return 1;
if(test170()) return 1;
if(test171()) return 1;
if(test172()) return 1;
if(test173()) return 1;
if(test174()) return 1;
if(test175()) return 1;
if(test176()) return 1;
if(test177()) return 1;
if(test178()) return 1;
if(test179()) return 1;
if(test180()) return 1;
if(test181()) return 1;
if(test182()) return 1;
if(test183()) return 1;
if(test184()) return 1;
if(test185()) return 1;
if(test186()) return 1;
if(test187()) return 1;
if(test188()) return 1;
if(test189()) return 1;
if(test190()) return 1;
if(test191()) return 1;
if(test192()) return 1;
if(test193()) return 1;
if(test194()) return 1;
if(test195()) return 1;
if(test196()) return 1;
if(test197()) return 1;
if(test198()) return 1;
if(test199()) return 1;
if(test200()) return 1;
if(test201()) return 1;
if(test202()) return 1;
if(test203()) return 1;
if(test204()) return 1;
if(test205()) return 1;
if(test206()) return 1;
if(test207()) return 1;
if(test208()) return 1;
if(test209()) return 1;
if(test210()) return 1;
if(test211()) return 1;
if(test212()) return 1;
if(test213()) return 1;
if(test214()) return 1;
if(test215()) return 1;
if(test216()) return 1;
if(test217()) return 1;
if(test218()) return 1;
if(test219()) return 1;
if(test220()) return 1;
if(test221()) return 1;
if(test222()) return 1;
if(test223()) return 1;
if(test224()) return 1;
if(test225()) return 1;
if(test226()) return 1;
if(test227()) return 1;
if(test228()) return 1;
if(test229()) return 1;
if(test230()) return 1;
if(test231()) return 1;
if(test232()) return 1;
if(test233()) return 1;
if(test234()) return 1;
if(test235()) return 1;
if(test236()) return 1;
if(test237()) return 1;
if(test238()) return 1;
if(test239()) return 1;
if(test240()) return 1;
if(test241()) return 1;
if(test242()) return 1;
if(test243()) return 1;
if(test244()) return 1;
if(test245()) return 1;
if(test246()) return 1;
if(test247()) return 1;
if(test248()) return 1;
if(test249()) return 1;
if(test250()) return 1;
if(test251()) return 1;
if(test252()) return 1;
if(test253()) return 1;
if(test254()) return 1;
if(test255()) return 1;
if(test256()) return 1;
if(test257()) return 1;
if(test258()) return 1;
if(test259()) return 1;
if(test260()) return 1;
if(test261()) return 1;
if(test262()) return 1;
if(test263()) return 1;
if(test264()) return 1;
if(test265()) return 1;
if(test266()) return 1;
if(test267()) return 1;
if(test268()) return 1;
if(test269()) return 1;
if(test270()) return 1;
if(test271()) return 1;
if(test272()) return 1;
if(test273()) return 1;
if(test274()) return 1;
if(test275()) return 1;
if(test276()) return 1;
if(test277()) return 1;
if(test278()) return 1;
if(test279()) return 1;
if(test280()) return 1;
if(test281()) return 1;
if(test282()) return 1;
if(test283()) return 1;
if(test284()) return 1;
if(test285()) return 1;
if(test286()) return 1;
if(test287()) return 1;
return 0;}