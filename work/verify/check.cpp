#include <algorithm>
#include <iostream>
#include <string>
#include <vector>


int test0() {
    std::cout << "Hello, world!" << '\n';
    return 0;
}


int test1() {
    int score = 6;
    score = score + 4;
    std::cout << score << '\n';
    return 0;
}


int test2() {
    int count = 3;
    double length = 2.5;
    auto total = count * length;
    std::cout << total << '\n';
    return 0;
}


int test3() {
    int coins = 17;
    std::cout << coins / 5 << '\n';
    std::cout << coins % 5 << '\n';
    return 0;
}


int test4() {
    int score = 60;
    if (score >= 60) {
        std::cout << "pass" << '\n';
    } else {
        std::cout << "retry" << '\n';
    }
    return 0;
}


int test5() {
    int hour = 12;
    std::cout << ((hour >= 9 && hour < 17) ? 1 : 0) << '\n';
    return 0;
}


int test6() {
    for (int i = 0; i < 3; i++) {
        std::cout << i << '\n';
    }
    return 0;
}


int test7() {
    int n = 3;
    while (n > 0) {
        std::cout << n << '\n';
        n -= 1;
    }
    return 0;
}


int test8() {
    for (int i = 1; i < 6; i++) {
        if (i == 2) continue;
        if (i == 4) break;
        std::cout << i << '\n';
    }
    return 0;
}


int twice(int x) {
    return x * 2;
}

int test9() {
    std::cout << twice(4) << '\n';
    return 0;
}


int test10() {
    int a[] = { 8, 5, 9 };
    std::cout << a[1] << '\n';
    return 0;
}


int test11() {
    int a[] = { 2, 4, 7 };
    int total = 0;
    for (int x : a) {
        total += x;
    }
    std::cout << total << '\n';
    return 0;
}


int test12() {
    int score = 5;
    int& other = score;
    other += 3;
    std::cout << score << '\n';
    return 0;
}



int test13() {
    std::vector<int> a{2, 7};
    a.push_back(4);
    std::cout << a.size() << '\n';
    std::cout << a.back() << '\n';
    return 0;
}



int test14() {
    std::string name = "Code";
    name += "Cat";
    std::cout << name.substr(4, 3) << '\n';
    return 0;
}


class Counter {
    int n = 0;
public:
    void add() { ++n; }
    int get() const { return n; }
};

int test15() {
    Counter c;
    c.add();
    c.add();
    std::cout << c.get() << '\n';
    return 0;
}




int test16() {
    std::vector<int> v{8, 3, 5};
    std::sort(v.begin(), v.end());
    std::cout << v.front() << '\n';
    return 0;
}




int test17() {
    std::vector<int> marks{59, 60, 87, 99};
    auto passed = std::count_if(marks.begin(), marks.end(),
        [](int x) { return x >= 60; });
    std::cout << passed << '\n';
    return 0;
}


int test18() {
    int x = 8;
    int y = 4;
    int temp = x;
    x = y;
    y = temp;
    int result = y - x;
    std::cout << result << '\n';
    return 0;
}


int test19() {
    int count = 22;
    int result = count % 3;
    std::cout << result << '\n';
    return 0;
}


int test20() {
    int result = 8;
    result += 2;
    result *= 2;
    std::cout << result << '\n';
    return 0;
}


int test21() {
    int a[] = { 6, 2, 4, 1, 10 };
    int result = a[0];
    for (int i = 1; i < 5; i++) {
        if (a[i] > result) result = a[i];
    }
    std::cout << result << '\n';
    return 0;
}


int test22() {
    int a[] = { 7, 2, 3, 1, 10 };
    int x = 10;
    int result = a[x % 5];
    std::cout << result << '\n';
    return 0;
}


int test23() {
    int x = 11;
    int result = 0;
    while (x > 0) {
        x -= 2;
        result += 1;
    }
    std::cout << result << '\n';
    return 0;
}


int test24() {
    int result = 0;
    for (int i = 1; i < 9; i++) {
        result += i;
    }
    std::cout << result << '\n';
    return 0;
}


int test25() {
    int a[] = { 4, 2, 3, 1, 7 };
    int result = 0;
    for (int i = 1; i < 5; i++) {
        result += a[i] - a[i - 1];
    }
    std::cout << result << '\n';
    return 0;
}


int test26() {
    int x = 72;
    int result = x / 10 + x % 10;
    std::cout << result << '\n';
    return 0;
}


int test27() {
    int result = 0;
    for (int i = 1; i < 5; i++) {
        if (i % 2 == 0) result += i;
        else result -= i;
    }
    std::cout << result << '\n';
    return 0;
}


int test28() {
    int a[] = { 8, 2, 2, 1, 10 };
    int result = a[0] + a[4];
    std::cout << result << '\n';
    return 0;
}


int test29() {
    int result = 0;
    for (int i = 1; i < 7; i++) {
        if (i == 4) continue;
        result += i;
    }
    std::cout << result << '\n';
    return 0;
}


int test30() {
    int result = 0;
    for (int i = 1; i < 11; i++) {
        if (i >= 3 && i < 10) result += 1;
    }
    std::cout << result << '\n';
    return 0;
}


int test31() {
    int result = 0;
    for (int i = 1; i < 6; i++) {
        if (i % 2 == 0) result += i;
    }
    std::cout << result << '\n';
    return 0;
}


int test32() {
    int x = 64;
    int result = x % 10 * 10 + x / 10;
    std::cout << result << '\n';
    return 0;
}


int test33() {
    int result = 0;
    for (int i = 1; i < 8; i++) {
        if (i == 4) break;
        result = i;
    }
    std::cout << result << '\n';
    return 0;
}


int test34() {
    int result = 2;
    for (int i = 0; i < 4; i++) {
        result *= 2;
    }
    std::cout << result << '\n';
    return 0;
}


int test35() {
    int result = 0;
    for (int i = 1; i < 5; i++) {
        result += i * i;
    }
    std::cout << result << '\n';
    return 0;
}


int test36() {
    int x = 9;
    int y = 3;
    int temp = x;
    x = y;
    y = temp;
    int result = y - x;
    std::cout << result << '\n';
    return 0;
}


int test37() {
    int count = 9;
    int result = count % 2;
    std::cout << result << '\n';
    return 0;
}


int test38() {
    int result = 5;
    result += 4;
    result *= 2;
    std::cout << result << '\n';
    return 0;
}


int test39() {
    int a[] = { 8, 2, 3, 1, 11 };
    int result = a[0];
    for (int i = 1; i < 5; i++) {
        if (a[i] > result) result = a[i];
    }
    std::cout << result << '\n';
    return 0;
}


int test40() {
    int a[] = { 4, 2, 2, 1, 6 };
    int x = 6;
    int result = a[x % 5];
    std::cout << result << '\n';
    return 0;
}


int test41() {
    int x = 29;
    int result = 0;
    while (x > 0) {
        x -= 4;
        result += 1;
    }
    std::cout << result << '\n';
    return 0;
}


int test42() {
    int result = 0;
    for (int i = 1; i < 6; i++) {
        result += i;
    }
    std::cout << result << '\n';
    return 0;
}


int test43() {
    int a[] = { 6, 2, 2, 1, 8 };
    int result = 0;
    for (int i = 1; i < 5; i++) {
        result += a[i] - a[i - 1];
    }
    std::cout << result << '\n';
    return 0;
}


int test44() {
    int x = 44;
    int result = x / 10 + x % 10;
    std::cout << result << '\n';
    return 0;
}


int test45() {
    int result = 0;
    for (int i = 1; i < 7; i++) {
        if (i % 2 == 0) result += i;
        else result -= i;
    }
    std::cout << result << '\n';
    return 0;
}


int test46() {
    int a[] = { 5, 2, 4, 1, 9 };
    int result = a[0] + a[4];
    std::cout << result << '\n';
    return 0;
}


int test47() {
    int result = 0;
    for (int i = 1; i < 9; i++) {
        if (i == 3) continue;
        result += i;
    }
    std::cout << result << '\n';
    return 0;
}


int test48() {
    int result = 0;
    for (int i = 1; i < 7; i++) {
        if (i >= 2 && i < 6) result += 1;
    }
    std::cout << result << '\n';
    return 0;
}


int test49() {
    int result = 0;
    for (int i = 1; i < 8; i++) {
        if (i % 2 == 0) result += i;
    }
    std::cout << result << '\n';
    return 0;
}


int test50() {
    int x = 83;
    int result = x % 10 * 10 + x / 10;
    std::cout << result << '\n';
    return 0;
}


int test51() {
    int result = 0;
    for (int i = 1; i < 9; i++) {
        if (i == 6) break;
        result = i;
    }
    std::cout << result << '\n';
    return 0;
}


int test52() {
    int result = 4;
    for (int i = 0; i < 4; i++) {
        result *= 2;
    }
    std::cout << result << '\n';
    return 0;
}


int test53() {
    int result = 0;
    for (int i = 1; i < 4; i++) {
        result += i * i;
    }
    std::cout << result << '\n';
    return 0;
}


int test54() {
    int x = 10;
    int y = 2;
    int temp = x;
    x = y;
    y = temp;
    int result = y - x;
    std::cout << result << '\n';
    return 0;
}


int test55() {
    int count = 25;
    int result = count % 4;
    std::cout << result << '\n';
    return 0;
}


int test56() {
    int result = 7;
    result += 3;
    result *= 2;
    std::cout << result << '\n';
    return 0;
}


int test57() {
    int a[] = { 5, 2, 2, 1, 7 };
    int result = a[0];
    for (int i = 1; i < 5; i++) {
        if (a[i] > result) result = a[i];
    }
    std::cout << result << '\n';
    return 0;
}


int test58() {
    int a[] = { 6, 2, 4, 1, 10 };
    int x = 10;
    int result = a[x % 5];
    std::cout << result << '\n';
    return 0;
}


int test59() {
    int x = 13;
    int result = 0;
    while (x > 0) {
        x -= 3;
        result += 1;
    }
    std::cout << result << '\n';
    return 0;
}


int test60() {
    int result = 0;
    for (int i = 1; i < 8; i++) {
        result += i;
    }
    std::cout << result << '\n';
    return 0;
}


int test61() {
    int a[] = { 8, 2, 4, 1, 12 };
    int result = 0;
    for (int i = 1; i < 5; i++) {
        result += a[i] - a[i - 1];
    }
    std::cout << result << '\n';
    return 0;
}


int test62() {
    int x = 63;
    int result = x / 10 + x % 10;
    std::cout << result << '\n';
    return 0;
}


int test63() {
    int result = 0;
    for (int i = 1; i < 5; i++) {
        if (i % 2 == 0) result += i;
        else result -= i;
    }
    std::cout << result << '\n';
    return 0;
}


int test64() {
    int a[] = { 7, 2, 3, 1, 10 };
    int result = a[0] + a[4];
    std::cout << result << '\n';
    return 0;
}


int test65() {
    int result = 0;
    for (int i = 1; i < 6; i++) {
        if (i == 2) continue;
        result += i;
    }
    std::cout << result << '\n';
    return 0;
}


int test66() {
    int result = 0;
    for (int i = 1; i < 11; i++) {
        if (i >= 4 && i < 10) result += 1;
    }
    std::cout << result << '\n';
    return 0;
}


int test67() {
    int result = 0;
    for (int i = 1; i < 5; i++) {
        if (i % 2 == 0) result += i;
    }
    std::cout << result << '\n';
    return 0;
}


int test68() {
    int x = 72;
    int result = x % 10 * 10 + x / 10;
    std::cout << result << '\n';
    return 0;
}


int test69() {
    int result = 0;
    for (int i = 1; i < 13; i++) {
        if (i == 8) break;
        result = i;
    }
    std::cout << result << '\n';
    return 0;
}


int test70() {
    int result = 3;
    for (int i = 0; i < 4; i++) {
        result *= 2;
    }
    std::cout << result << '\n';
    return 0;
}


int test71() {
    int result = 0;
    for (int i = 1; i < 3; i++) {
        result += i * i;
    }
    std::cout << result << '\n';
    return 0;
}


int test72() {
    int x = 9;
    int y = 4;
    int temp = x;
    x = y;
    y = temp;
    int result = y - x;
    std::cout << result << '\n';
    return 0;
}


int test73() {
    int count = 25;
    int result = count % 3;
    std::cout << result << '\n';
    return 0;
}


int test74() {
    int result = 4;
    result += 2;
    result *= 2;
    std::cout << result << '\n';
    return 0;
}


int test75() {
    int a[] = { 7, 2, 4, 1, 11 };
    int result = a[0];
    for (int i = 1; i < 5; i++) {
        if (a[i] > result) result = a[i];
    }
    std::cout << result << '\n';
    return 0;
}


int test76() {
    int a[] = { 8, 2, 3, 1, 11 };
    int x = 11;
    int result = a[x % 5];
    std::cout << result << '\n';
    return 0;
}


int test77() {
    int x = 13;
    int result = 0;
    while (x > 0) {
        x -= 2;
        result += 1;
    }
    std::cout << result << '\n';
    return 0;
}


int test78() {
    int result = 0;
    for (int i = 1; i < 5; i++) {
        result += i;
    }
    std::cout << result << '\n';
    return 0;
}


int test79() {
    int a[] = { 5, 2, 3, 1, 8 };
    int result = 0;
    for (int i = 1; i < 5; i++) {
        result += a[i] - a[i - 1];
    }
    std::cout << result << '\n';
    return 0;
}


int test80() {
    int x = 82;
    int result = x / 10 + x % 10;
    std::cout << result << '\n';
    return 0;
}


int test81() {
    int result = 0;
    for (int i = 1; i < 7; i++) {
        if (i % 2 == 0) result += i;
        else result -= i;
    }
    std::cout << result << '\n';
    return 0;
}


int test82() {
    int a[] = { 4, 2, 2, 1, 6 };
    int result = a[0] + a[4];
    std::cout << result << '\n';
    return 0;
}


int test83() {
    int result = 0;
    for (int i = 1; i < 8; i++) {
        if (i == 4) continue;
        result += i;
    }
    std::cout << result << '\n';
    return 0;
}


int test84() {
    int result = 0;
    for (int i = 1; i < 12; i++) {
        if (i >= 3 && i < 11) result += 1;
    }
    std::cout << result << '\n';
    return 0;
}


int test85() {
    int result = 0;
    for (int i = 1; i < 7; i++) {
        if (i % 2 == 0) result += i;
    }
    std::cout << result << '\n';
    return 0;
}


int test86() {
    int x = 74;
    int result = x % 10 * 10 + x / 10;
    std::cout << result << '\n';
    return 0;
}


int test87() {
    int result = 0;
    for (int i = 1; i < 9; i++) {
        if (i == 5) break;
        result = i;
    }
    std::cout << result << '\n';
    return 0;
}


int test88() {
    int result = 2;
    for (int i = 0; i < 4; i++) {
        result *= 2;
    }
    std::cout << result << '\n';
    return 0;
}


int test89() {
    int result = 0;
    for (int i = 1; i < 5; i++) {
        result += i * i;
    }
    std::cout << result << '\n';
    return 0;
}


int test90() {
    int x = 10;
    int y = 3;
    int temp = x;
    x = y;
    y = temp;
    int result = y - x;
    std::cout << result << '\n';
    return 0;
}


int test91() {
    int count = 11;
    int result = count % 2;
    std::cout << result << '\n';
    return 0;
}


int test92() {
    int result = 6;
    result += 4;
    result *= 2;
    std::cout << result << '\n';
    return 0;
}


int test93() {
    int a[] = { 4, 2, 3, 1, 7 };
    int result = a[0];
    for (int i = 1; i < 5; i++) {
        if (a[i] > result) result = a[i];
    }
    std::cout << result << '\n';
    return 0;
}


int test94() {
    int a[] = { 5, 2, 2, 1, 7 };
    int x = 7;
    int result = a[x % 5];
    std::cout << result << '\n';
    return 0;
}


int test95() {
    int x = 33;
    int result = 0;
    while (x > 0) {
        x -= 4;
        result += 1;
    }
    std::cout << result << '\n';
    return 0;
}


int test96() {
    int result = 0;
    for (int i = 1; i < 7; i++) {
        result += i;
    }
    std::cout << result << '\n';
    return 0;
}


int test97() {
    int a[] = { 7, 2, 2, 1, 9 };
    int result = 0;
    for (int i = 1; i < 5; i++) {
        result += a[i] - a[i - 1];
    }
    std::cout << result << '\n';
    return 0;
}


int test98() {
    int x = 54;
    int result = x / 10 + x % 10;
    std::cout << result << '\n';
    return 0;
}


int test99() {
    int result = 0;
    for (int i = 1; i < 9; i++) {
        if (i % 2 == 0) result += i;
        else result -= i;
    }
    std::cout << result << '\n';
    return 0;
}


int test100() {
    int a[] = { 6, 2, 4, 1, 10 };
    int result = a[0] + a[4];
    std::cout << result << '\n';
    return 0;
}


int test101() {
    int result = 0;
    for (int i = 1; i < 5; i++) {
        if (i == 3) continue;
        result += i;
    }
    std::cout << result << '\n';
    return 0;
}


int test102() {
    int result = 0;
    for (int i = 1; i < 8; i++) {
        if (i >= 2 && i < 7) result += 1;
    }
    std::cout << result << '\n';
    return 0;
}


int test103() {
    int result = 0;
    for (int i = 1; i < 9; i++) {
        if (i % 2 == 0) result += i;
    }
    std::cout << result << '\n';
    return 0;
}


int test104() {
    int x = 73;
    int result = x % 10 * 10 + x / 10;
    std::cout << result << '\n';
    return 0;
}


int test105() {
    int result = 0;
    for (int i = 1; i < 10; i++) {
        if (i == 7) break;
        result = i;
    }
    std::cout << result << '\n';
    return 0;
}


int test106() {
    int result = 4;
    for (int i = 0; i < 4; i++) {
        result *= 2;
    }
    std::cout << result << '\n';
    return 0;
}


int test107() {
    int result = 0;
    for (int i = 1; i < 4; i++) {
        result += i * i;
    }
    std::cout << result << '\n';
    return 0;
}


int test108() {
    int x = 6;
    int y = 2;
    int temp = x;
    x = y;
    y = temp;
    int result = y - x;
    std::cout << result << '\n';
    return 0;
}


int test109() {
    int count = 29;
    int result = count % 4;
    std::cout << result << '\n';
    return 0;
}


int test110() {
    int result = 8;
    result += 3;
    result *= 2;
    std::cout << result << '\n';
    return 0;
}


int test111() {
    int a[] = { 6, 2, 2, 1, 8 };
    int result = a[0];
    for (int i = 1; i < 5; i++) {
        if (a[i] > result) result = a[i];
    }
    std::cout << result << '\n';
    return 0;
}


int test112() {
    int a[] = { 7, 2, 4, 1, 11 };
    int x = 11;
    int result = a[x % 5];
    std::cout << result << '\n';
    return 0;
}


int test113() {
    int x = 16;
    int result = 0;
    while (x > 0) {
        x -= 3;
        result += 1;
    }
    std::cout << result << '\n';
    return 0;
}


int test114() {
    int result = 0;
    for (int i = 1; i < 9; i++) {
        result += i;
    }
    std::cout << result << '\n';
    return 0;
}


int test115() {
    int a[] = { 4, 2, 4, 1, 8 };
    int result = 0;
    for (int i = 1; i < 5; i++) {
        result += a[i] - a[i - 1];
    }
    std::cout << result << '\n';
    return 0;
}


int test116() {
    int x = 73;
    int result = x / 10 + x % 10;
    std::cout << result << '\n';
    return 0;
}


int test117() {
    int result = 0;
    for (int i = 1; i < 5; i++) {
        if (i % 2 == 0) result += i;
        else result -= i;
    }
    std::cout << result << '\n';
    return 0;
}


int test118() {
    int a[] = { 8, 2, 3, 1, 11 };
    int result = a[0] + a[4];
    std::cout << result << '\n';
    return 0;
}


int test119() {
    int result = 0;
    for (int i = 1; i < 7; i++) {
        if (i == 2) continue;
        result += i;
    }
    std::cout << result << '\n';
    return 0;
}


int test120() {
    int result = 0;
    for (int i = 1; i < 12; i++) {
        if (i >= 4 && i < 11) result += 1;
    }
    std::cout << result << '\n';
    return 0;
}


int test121() {
    int result = 0;
    for (int i = 1; i < 6; i++) {
        if (i % 2 == 0) result += i;
    }
    std::cout << result << '\n';
    return 0;
}


int test122() {
    int x = 82;
    int result = x % 10 * 10 + x / 10;
    std::cout << result << '\n';
    return 0;
}


int test123() {
    int result = 0;
    for (int i = 1; i < 9; i++) {
        if (i == 4) break;
        result = i;
    }
    std::cout << result << '\n';
    return 0;
}


int test124() {
    int result = 3;
    for (int i = 0; i < 4; i++) {
        result *= 2;
    }
    std::cout << result << '\n';
    return 0;
}


int test125() {
    int result = 0;
    for (int i = 1; i < 3; i++) {
        result += i * i;
    }
    std::cout << result << '\n';
    return 0;
}


int test126() {
    int x = 10;
    int y = 4;
    int temp = x;
    x = y;
    y = temp;
    int result = y - x;
    std::cout << result << '\n';
    return 0;
}


int test127() {
    int count = 13;
    int result = count % 3;
    std::cout << result << '\n';
    return 0;
}


int test128() {
    int result = 5;
    result += 2;
    result *= 2;
    std::cout << result << '\n';
    return 0;
}


int test129() {
    int a[] = { 8, 2, 4, 1, 12 };
    int result = a[0];
    for (int i = 1; i < 5; i++) {
        if (a[i] > result) result = a[i];
    }
    std::cout << result << '\n';
    return 0;
}


int test130() {
    int a[] = { 4, 2, 3, 1, 7 };
    int x = 7;
    int result = a[x % 5];
    std::cout << result << '\n';
    return 0;
}


int test131() {
    int x = 15;
    int result = 0;
    while (x > 0) {
        x -= 2;
        result += 1;
    }
    std::cout << result << '\n';
    return 0;
}


int test132() {
    int result = 0;
    for (int i = 1; i < 6; i++) {
        result += i;
    }
    std::cout << result << '\n';
    return 0;
}


int test133() {
    int a[] = { 6, 2, 3, 1, 9 };
    int result = 0;
    for (int i = 1; i < 5; i++) {
        result += a[i] - a[i - 1];
    }
    std::cout << result << '\n';
    return 0;
}


int test134() {
    int x = 42;
    int result = x / 10 + x % 10;
    std::cout << result << '\n';
    return 0;
}


int test135() {
    int result = 0;
    for (int i = 1; i < 7; i++) {
        if (i % 2 == 0) result += i;
        else result -= i;
    }
    std::cout << result << '\n';
    return 0;
}


int test136() {
    int a[] = { 5, 2, 2, 1, 7 };
    int result = a[0] + a[4];
    std::cout << result << '\n';
    return 0;
}


int test137() {
    int result = 0;
    for (int i = 1; i < 9; i++) {
        if (i == 4) continue;
        result += i;
    }
    std::cout << result << '\n';
    return 0;
}


int test138() {
    int result = 0;
    for (int i = 1; i < 8; i++) {
        if (i >= 3 && i < 7) result += 1;
    }
    std::cout << result << '\n';
    return 0;
}


int test139() {
    int result = 0;
    for (int i = 1; i < 8; i++) {
        if (i % 2 == 0) result += i;
    }
    std::cout << result << '\n';
    return 0;
}


int test140() {
    int x = 84;
    int result = x % 10 * 10 + x / 10;
    std::cout << result << '\n';
    return 0;
}


int test141() {
    int result = 0;
    for (int i = 1; i < 10; i++) {
        if (i == 6) break;
        result = i;
    }
    std::cout << result << '\n';
    return 0;
}


int test142() {
    int result = 2;
    for (int i = 0; i < 4; i++) {
        result *= 2;
    }
    std::cout << result << '\n';
    return 0;
}


int test143() {
    int result = 0;
    for (int i = 1; i < 5; i++) {
        result += i * i;
    }
    std::cout << result << '\n';
    return 0;
}


int test144() {
    int x = 11;
    int y = 3;
    int temp = x;
    x = y;
    y = temp;
    int result = y - x;
    std::cout << result << '\n';
    return 0;
}


int test145() {
    int count = 13;
    int result = count % 2;
    std::cout << result << '\n';
    return 0;
}


int test146() {
    int result = 7;
    result += 4;
    result *= 2;
    std::cout << result << '\n';
    return 0;
}


int test147() {
    int a[] = { 5, 2, 3, 1, 8 };
    int result = a[0];
    for (int i = 1; i < 5; i++) {
        if (a[i] > result) result = a[i];
    }
    std::cout << result << '\n';
    return 0;
}


int test148() {
    int a[] = { 6, 2, 2, 1, 8 };
    int x = 8;
    int result = a[x % 5];
    std::cout << result << '\n';
    return 0;
}


int test149() {
    int x = 17;
    int result = 0;
    while (x > 0) {
        x -= 4;
        result += 1;
    }
    std::cout << result << '\n';
    return 0;
}


int test150() {
    int result = 0;
    for (int i = 1; i < 8; i++) {
        result += i;
    }
    std::cout << result << '\n';
    return 0;
}


int test151() {
    int a[] = { 8, 2, 2, 1, 10 };
    int result = 0;
    for (int i = 1; i < 5; i++) {
        result += a[i] - a[i - 1];
    }
    std::cout << result << '\n';
    return 0;
}


int test152() {
    int x = 64;
    int result = x / 10 + x % 10;
    std::cout << result << '\n';
    return 0;
}


int test153() {
    int result = 0;
    for (int i = 1; i < 5; i++) {
        if (i % 2 == 0) result += i;
        else result -= i;
    }
    std::cout << result << '\n';
    return 0;
}


int test154() {
    int a[] = { 7, 2, 4, 1, 11 };
    int result = a[0] + a[4];
    std::cout << result << '\n';
    return 0;
}


int test155() {
    int result = 0;
    for (int i = 1; i < 6; i++) {
        if (i == 3) continue;
        result += i;
    }
    std::cout << result << '\n';
    return 0;
}


int test156() {
    int result = 0;
    for (int i = 1; i < 9; i++) {
        if (i >= 2 && i < 8) result += 1;
    }
    std::cout << result << '\n';
    return 0;
}


int test157() {
    int result = 0;
    for (int i = 1; i < 5; i++) {
        if (i % 2 == 0) result += i;
    }
    std::cout << result << '\n';
    return 0;
}


int test158() {
    int x = 83;
    int result = x % 10 * 10 + x / 10;
    std::cout << result << '\n';
    return 0;
}


int test159() {
    int result = 0;
    for (int i = 1; i < 11; i++) {
        if (i == 8) break;
        result = i;
    }
    std::cout << result << '\n';
    return 0;
}


int test160() {
    int result = 4;
    for (int i = 0; i < 4; i++) {
        result *= 2;
    }
    std::cout << result << '\n';
    return 0;
}


int test161() {
    int result = 0;
    for (int i = 1; i < 4; i++) {
        result += i * i;
    }
    std::cout << result << '\n';
    return 0;
}


int test162() {
    int x = 7;
    int y = 2;
    int temp = x;
    x = y;
    y = temp;
    int result = y - x;
    std::cout << result << '\n';
    return 0;
}


int test163() {
    int count = 33;
    int result = count % 4;
    std::cout << result << '\n';
    return 0;
}


int test164() {
    int result = 4;
    result += 3;
    result *= 2;
    std::cout << result << '\n';
    return 0;
}


int test165() {
    int a[] = { 7, 2, 2, 1, 9 };
    int result = a[0];
    for (int i = 1; i < 5; i++) {
        if (a[i] > result) result = a[i];
    }
    std::cout << result << '\n';
    return 0;
}


int test166() {
    int a[] = { 8, 2, 4, 1, 12 };
    int x = 12;
    int result = a[x % 5];
    std::cout << result << '\n';
    return 0;
}


int test167() {
    int x = 19;
    int result = 0;
    while (x > 0) {
        x -= 3;
        result += 1;
    }
    std::cout << result << '\n';
    return 0;
}


int test168() {
    int result = 0;
    for (int i = 1; i < 5; i++) {
        result += i;
    }
    std::cout << result << '\n';
    return 0;
}


int test169() {
    int a[] = { 5, 2, 4, 1, 9 };
    int result = 0;
    for (int i = 1; i < 5; i++) {
        result += a[i] - a[i - 1];
    }
    std::cout << result << '\n';
    return 0;
}


int test170() {
    int x = 83;
    int result = x / 10 + x % 10;
    std::cout << result << '\n';
    return 0;
}


int test171() {
    int result = 0;
    for (int i = 1; i < 7; i++) {
        if (i % 2 == 0) result += i;
        else result -= i;
    }
    std::cout << result << '\n';
    return 0;
}


int test172() {
    int a[] = { 4, 2, 3, 1, 7 };
    int result = a[0] + a[4];
    std::cout << result << '\n';
    return 0;
}


int test173() {
    int result = 0;
    for (int i = 1; i < 8; i++) {
        if (i == 2) continue;
        result += i;
    }
    std::cout << result << '\n';
    return 0;
}


int test174() {
    int result = 0;
    for (int i = 1; i < 13; i++) {
        if (i >= 4 && i < 12) result += 1;
    }
    std::cout << result << '\n';
    return 0;
}


int test175() {
    int result = 0;
    for (int i = 1; i < 7; i++) {
        if (i % 2 == 0) result += i;
    }
    std::cout << result << '\n';
    return 0;
}


int test176() {
    int x = 92;
    int result = x % 10 * 10 + x / 10;
    std::cout << result << '\n';
    return 0;
}


int test177() {
    int result = 0;
    for (int i = 1; i < 10; i++) {
        if (i == 5) break;
        result = i;
    }
    std::cout << result << '\n';
    return 0;
}


int test178() {
    int result = 3;
    for (int i = 0; i < 4; i++) {
        result *= 2;
    }
    std::cout << result << '\n';
    return 0;
}


int test179() {
    int result = 0;
    for (int i = 1; i < 3; i++) {
        result += i * i;
    }
    std::cout << result << '\n';
    return 0;
}


int test180() {
    int x = 11;
    int y = 4;
    int temp = x;
    x = y;
    y = temp;
    int result = y - x;
    std::cout << result << '\n';
    return 0;
}


int test181() {
    int count = 16;
    int result = count % 3;
    std::cout << result << '\n';
    return 0;
}


int test182() {
    int result = 6;
    result += 2;
    result *= 2;
    std::cout << result << '\n';
    return 0;
}


int test183() {
    int a[] = { 4, 2, 4, 1, 8 };
    int result = a[0];
    for (int i = 1; i < 5; i++) {
        if (a[i] > result) result = a[i];
    }
    std::cout << result << '\n';
    return 0;
}


int test184() {
    int a[] = { 5, 2, 3, 1, 8 };
    int x = 8;
    int result = a[x % 5];
    std::cout << result << '\n';
    return 0;
}


int test185() {
    int x = 17;
    int result = 0;
    while (x > 0) {
        x -= 2;
        result += 1;
    }
    std::cout << result << '\n';
    return 0;
}


int test186() {
    int result = 0;
    for (int i = 1; i < 7; i++) {
        result += i;
    }
    std::cout << result << '\n';
    return 0;
}


int test187() {
    int a[] = { 7, 2, 3, 1, 10 };
    int result = 0;
    for (int i = 1; i < 5; i++) {
        result += a[i] - a[i - 1];
    }
    std::cout << result << '\n';
    return 0;
}


int test188() {
    int x = 52;
    int result = x / 10 + x % 10;
    std::cout << result << '\n';
    return 0;
}


int test189() {
    int result = 0;
    for (int i = 1; i < 9; i++) {
        if (i % 2 == 0) result += i;
        else result -= i;
    }
    std::cout << result << '\n';
    return 0;
}


int test190() {
    int a[] = { 6, 2, 2, 1, 8 };
    int result = a[0] + a[4];
    std::cout << result << '\n';
    return 0;
}


int test191() {
    int result = 0;
    for (int i = 1; i < 5; i++) {
        if (i == 4) continue;
        result += i;
    }
    std::cout << result << '\n';
    return 0;
}


int test192() {
    int result = 0;
    for (int i = 1; i < 9; i++) {
        if (i >= 3 && i < 8) result += 1;
    }
    std::cout << result << '\n';
    return 0;
}


int test193() {
    int result = 0;
    for (int i = 1; i < 9; i++) {
        if (i % 2 == 0) result += i;
    }
    std::cout << result << '\n';
    return 0;
}


int test194() {
    int x = 84;
    int result = x % 10 * 10 + x / 10;
    std::cout << result << '\n';
    return 0;
}


int test195() {
    int result = 0;
    for (int i = 1; i < 11; i++) {
        if (i == 7) break;
        result = i;
    }
    std::cout << result << '\n';
    return 0;
}


int test196() {
    int result = 2;
    for (int i = 0; i < 4; i++) {
        result *= 2;
    }
    std::cout << result << '\n';
    return 0;
}


int test197() {
    int result = 0;
    for (int i = 1; i < 5; i++) {
        result += i * i;
    }
    std::cout << result << '\n';
    return 0;
}


int test198() {
    int x = 7;
    int y = 3;
    int temp = x;
    x = y;
    y = temp;
    int result = y - x;
    std::cout << result << '\n';
    return 0;
}


int test199() {
    int count = 15;
    int result = count % 2;
    std::cout << result << '\n';
    return 0;
}


int test200() {
    int result = 8;
    result += 4;
    result *= 2;
    std::cout << result << '\n';
    return 0;
}


int test201() {
    int a[] = { 6, 2, 3, 1, 9 };
    int result = a[0];
    for (int i = 1; i < 5; i++) {
        if (a[i] > result) result = a[i];
    }
    std::cout << result << '\n';
    return 0;
}


int test202() {
    int a[] = { 7, 2, 2, 1, 9 };
    int x = 9;
    int result = a[x % 5];
    std::cout << result << '\n';
    return 0;
}


int test203() {
    int x = 21;
    int result = 0;
    while (x > 0) {
        x -= 4;
        result += 1;
    }
    std::cout << result << '\n';
    return 0;
}


int test204() {
    int result = 0;
    for (int i = 1; i < 9; i++) {
        result += i;
    }
    std::cout << result << '\n';
    return 0;
}


int test205() {
    int a[] = { 4, 2, 2, 1, 6 };
    int result = 0;
    for (int i = 1; i < 5; i++) {
        result += a[i] - a[i - 1];
    }
    std::cout << result << '\n';
    return 0;
}


int test206() {
    int x = 74;
    int result = x / 10 + x % 10;
    std::cout << result << '\n';
    return 0;
}


int test207() {
    int result = 0;
    for (int i = 1; i < 5; i++) {
        if (i % 2 == 0) result += i;
        else result -= i;
    }
    std::cout << result << '\n';
    return 0;
}


int test208() {
    int a[] = { 8, 2, 4, 1, 12 };
    int result = a[0] + a[4];
    std::cout << result << '\n';
    return 0;
}


int test209() {
    int result = 0;
    for (int i = 1; i < 7; i++) {
        if (i == 3) continue;
        result += i;
    }
    std::cout << result << '\n';
    return 0;
}


int test210() {
    int result = 0;
    for (int i = 1; i < 10; i++) {
        if (i >= 2 && i < 9) result += 1;
    }
    std::cout << result << '\n';
    return 0;
}


int test211() {
    int result = 0;
    for (int i = 1; i < 6; i++) {
        if (i % 2 == 0) result += i;
    }
    std::cout << result << '\n';
    return 0;
}


int test212() {
    int x = 93;
    int result = x % 10 * 10 + x / 10;
    std::cout << result << '\n';
    return 0;
}


int test213() {
    int result = 0;
    for (int i = 1; i < 7; i++) {
        if (i == 4) break;
        result = i;
    }
    std::cout << result << '\n';
    return 0;
}


int test214() {
    int result = 4;
    for (int i = 0; i < 4; i++) {
        result *= 2;
    }
    std::cout << result << '\n';
    return 0;
}


int test215() {
    int result = 0;
    for (int i = 1; i < 4; i++) {
        result += i * i;
    }
    std::cout << result << '\n';
    return 0;
}


int test216() {
    int x = 8;
    int y = 2;
    int temp = x;
    x = y;
    y = temp;
    int result = y - x;
    std::cout << result << '\n';
    return 0;
}


int test217() {
    int count = 17;
    int result = count % 4;
    std::cout << result << '\n';
    return 0;
}


int test218() {
    int result = 5;
    result += 3;
    result *= 2;
    std::cout << result << '\n';
    return 0;
}


int test219() {
    int a[] = { 8, 2, 2, 1, 10 };
    int result = a[0];
    for (int i = 1; i < 5; i++) {
        if (a[i] > result) result = a[i];
    }
    std::cout << result << '\n';
    return 0;
}


int test220() {
    int a[] = { 4, 2, 4, 1, 8 };
    int x = 8;
    int result = a[x % 5];
    std::cout << result << '\n';
    return 0;
}


int test221() {
    int x = 22;
    int result = 0;
    while (x > 0) {
        x -= 3;
        result += 1;
    }
    std::cout << result << '\n';
    return 0;
}


int test222() {
    int result = 0;
    for (int i = 1; i < 6; i++) {
        result += i;
    }
    std::cout << result << '\n';
    return 0;
}


int test223() {
    int a[] = { 6, 2, 4, 1, 10 };
    int result = 0;
    for (int i = 1; i < 5; i++) {
        result += a[i] - a[i - 1];
    }
    std::cout << result << '\n';
    return 0;
}


int test224() {
    int x = 43;
    int result = x / 10 + x % 10;
    std::cout << result << '\n';
    return 0;
}


int test225() {
    int result = 0;
    for (int i = 1; i < 7; i++) {
        if (i % 2 == 0) result += i;
        else result -= i;
    }
    std::cout << result << '\n';
    return 0;
}


int test226() {
    int a[] = { 5, 2, 3, 1, 8 };
    int result = a[0] + a[4];
    std::cout << result << '\n';
    return 0;
}


int test227() {
    int result = 0;
    for (int i = 1; i < 9; i++) {
        if (i == 2) continue;
        result += i;
    }
    std::cout << result << '\n';
    return 0;
}


int test228() {
    int result = 0;
    for (int i = 1; i < 9; i++) {
        if (i >= 4 && i < 8) result += 1;
    }
    std::cout << result << '\n';
    return 0;
}


int test229() {
    int result = 0;
    for (int i = 1; i < 8; i++) {
        if (i % 2 == 0) result += i;
    }
    std::cout << result << '\n';
    return 0;
}


int test230() {
    int x = 82;
    int result = x % 10 * 10 + x / 10;
    std::cout << result << '\n';
    return 0;
}


int test231() {
    int result = 0;
    for (int i = 1; i < 11; i++) {
        if (i == 6) break;
        result = i;
    }
    std::cout << result << '\n';
    return 0;
}


int test232() {
    int result = 3;
    for (int i = 0; i < 4; i++) {
        result *= 2;
    }
    std::cout << result << '\n';
    return 0;
}


int test233() {
    int result = 0;
    for (int i = 1; i < 3; i++) {
        result += i * i;
    }
    std::cout << result << '\n';
    return 0;
}


int test234() {
    int x = 12;
    int y = 4;
    int temp = x;
    x = y;
    y = temp;
    int result = y - x;
    std::cout << result << '\n';
    return 0;
}


int test235() {
    int count = 19;
    int result = count % 3;
    std::cout << result << '\n';
    return 0;
}


int test236() {
    int result = 7;
    result += 2;
    result *= 2;
    std::cout << result << '\n';
    return 0;
}


int test237() {
    int a[] = { 5, 2, 4, 1, 9 };
    int result = a[0];
    for (int i = 1; i < 5; i++) {
        if (a[i] > result) result = a[i];
    }
    std::cout << result << '\n';
    return 0;
}


int test238() {
    int a[] = { 6, 2, 3, 1, 9 };
    int x = 9;
    int result = a[x % 5];
    std::cout << result << '\n';
    return 0;
}


int test239() {
    int x = 9;
    int result = 0;
    while (x > 0) {
        x -= 2;
        result += 1;
    }
    std::cout << result << '\n';
    return 0;
}


int test240() {
    int result = 0;
    for (int i = 1; i < 8; i++) {
        result += i;
    }
    std::cout << result << '\n';
    return 0;
}


int test241() {
    int a[] = { 8, 2, 3, 1, 11 };
    int result = 0;
    for (int i = 1; i < 5; i++) {
        result += a[i] - a[i - 1];
    }
    std::cout << result << '\n';
    return 0;
}


int test242() {
    int x = 62;
    int result = x / 10 + x % 10;
    std::cout << result << '\n';
    return 0;
}


int test243() {
    int result = 0;
    for (int i = 1; i < 5; i++) {
        if (i % 2 == 0) result += i;
        else result -= i;
    }
    std::cout << result << '\n';
    return 0;
}


int test244() {
    int a[] = { 7, 2, 2, 1, 9 };
    int result = a[0] + a[4];
    std::cout << result << '\n';
    return 0;
}


int test245() {
    int result = 0;
    for (int i = 1; i < 6; i++) {
        if (i == 4) continue;
        result += i;
    }
    std::cout << result << '\n';
    return 0;
}


int test246() {
    int result = 0;
    for (int i = 1; i < 10; i++) {
        if (i >= 3 && i < 9) result += 1;
    }
    std::cout << result << '\n';
    return 0;
}


int test247() {
    int result = 0;
    for (int i = 1; i < 5; i++) {
        if (i % 2 == 0) result += i;
    }
    std::cout << result << '\n';
    return 0;
}


int test248() {
    int x = 94;
    int result = x % 10 * 10 + x / 10;
    std::cout << result << '\n';
    return 0;
}


int test249() {
    int result = 0;
    for (int i = 1; i < 12; i++) {
        if (i == 8) break;
        result = i;
    }
    std::cout << result << '\n';
    return 0;
}


int test250() {
    int result = 2;
    for (int i = 0; i < 4; i++) {
        result *= 2;
    }
    std::cout << result << '\n';
    return 0;
}


int test251() {
    int result = 0;
    for (int i = 1; i < 5; i++) {
        result += i * i;
    }
    std::cout << result << '\n';
    return 0;
}


int test252() {
    int x = 8;
    int y = 3;
    int temp = x;
    x = y;
    y = temp;
    int result = y - x;
    std::cout << result << '\n';
    return 0;
}


int test253() {
    int count = 17;
    int result = count % 2;
    std::cout << result << '\n';
    return 0;
}


int test254() {
    int result = 4;
    result += 4;
    result *= 2;
    std::cout << result << '\n';
    return 0;
}


int test255() {
    int a[] = { 7, 2, 3, 1, 10 };
    int result = a[0];
    for (int i = 1; i < 5; i++) {
        if (a[i] > result) result = a[i];
    }
    std::cout << result << '\n';
    return 0;
}


int test256() {
    int a[] = { 8, 2, 2, 1, 10 };
    int x = 10;
    int result = a[x % 5];
    std::cout << result << '\n';
    return 0;
}


int test257() {
    int x = 25;
    int result = 0;
    while (x > 0) {
        x -= 4;
        result += 1;
    }
    std::cout << result << '\n';
    return 0;
}


int test258() {
    int result = 0;
    for (int i = 1; i < 5; i++) {
        result += i;
    }
    std::cout << result << '\n';
    return 0;
}


int test259() {
    int a[] = { 5, 2, 2, 1, 7 };
    int result = 0;
    for (int i = 1; i < 5; i++) {
        result += a[i] - a[i - 1];
    }
    std::cout << result << '\n';
    return 0;
}


int test260() {
    int x = 84;
    int result = x / 10 + x % 10;
    std::cout << result << '\n';
    return 0;
}


int test261() {
    int result = 0;
    for (int i = 1; i < 7; i++) {
        if (i % 2 == 0) result += i;
        else result -= i;
    }
    std::cout << result << '\n';
    return 0;
}


int test262() {
    int a[] = { 4, 2, 4, 1, 8 };
    int result = a[0] + a[4];
    std::cout << result << '\n';
    return 0;
}


int test263() {
    int result = 0;
    for (int i = 1; i < 8; i++) {
        if (i == 3) continue;
        result += i;
    }
    std::cout << result << '\n';
    return 0;
}


int test264() {
    int result = 0;
    for (int i = 1; i < 11; i++) {
        if (i >= 2 && i < 10) result += 1;
    }
    std::cout << result << '\n';
    return 0;
}


int test265() {
    int result = 0;
    for (int i = 1; i < 7; i++) {
        if (i % 2 == 0) result += i;
    }
    std::cout << result << '\n';
    return 0;
}


int test266() {
    int x = 73;
    int result = x % 10 * 10 + x / 10;
    std::cout << result << '\n';
    return 0;
}


int test267() {
    int result = 0;
    for (int i = 1; i < 8; i++) {
        if (i == 5) break;
        result = i;
    }
    std::cout << result << '\n';
    return 0;
}


int test268() {
    int result = 4;
    for (int i = 0; i < 4; i++) {
        result *= 2;
    }
    std::cout << result << '\n';
    return 0;
}


int test269() {
    int result = 0;
    for (int i = 1; i < 4; i++) {
        result += i * i;
    }
    std::cout << result << '\n';
    return 0;
}


int test270() {
    int x = 9;
    int y = 2;
    int temp = x;
    x = y;
    y = temp;
    int result = y - x;
    std::cout << result << '\n';
    return 0;
}


int test271() {
    int count = 21;
    int result = count % 4;
    std::cout << result << '\n';
    return 0;
}


int test272() {
    int result = 6;
    result += 3;
    result *= 2;
    std::cout << result << '\n';
    return 0;
}


int test273() {
    int a[] = { 4, 2, 2, 1, 6 };
    int result = a[0];
    for (int i = 1; i < 5; i++) {
        if (a[i] > result) result = a[i];
    }
    std::cout << result << '\n';
    return 0;
}


int test274() {
    int a[] = { 5, 2, 4, 1, 9 };
    int x = 9;
    int result = a[x % 5];
    std::cout << result << '\n';
    return 0;
}


int test275() {
    int x = 25;
    int result = 0;
    while (x > 0) {
        x -= 3;
        result += 1;
    }
    std::cout << result << '\n';
    return 0;
}


int test276() {
    int result = 0;
    for (int i = 1; i < 7; i++) {
        result += i;
    }
    std::cout << result << '\n';
    return 0;
}


int test277() {
    int a[] = { 7, 2, 4, 1, 11 };
    int result = 0;
    for (int i = 1; i < 5; i++) {
        result += a[i] - a[i - 1];
    }
    std::cout << result << '\n';
    return 0;
}


int test278() {
    int x = 53;
    int result = x / 10 + x % 10;
    std::cout << result << '\n';
    return 0;
}


int test279() {
    int result = 0;
    for (int i = 1; i < 9; i++) {
        if (i % 2 == 0) result += i;
        else result -= i;
    }
    std::cout << result << '\n';
    return 0;
}


int test280() {
    int a[] = { 6, 2, 3, 1, 9 };
    int result = a[0] + a[4];
    std::cout << result << '\n';
    return 0;
}


int test281() {
    int result = 0;
    for (int i = 1; i < 5; i++) {
        if (i == 2) continue;
        result += i;
    }
    std::cout << result << '\n';
    return 0;
}


int test282() {
    int result = 0;
    for (int i = 1; i < 10; i++) {
        if (i >= 4 && i < 9) result += 1;
    }
    std::cout << result << '\n';
    return 0;
}


int test283() {
    int result = 0;
    for (int i = 1; i < 9; i++) {
        if (i % 2 == 0) result += i;
    }
    std::cout << result << '\n';
    return 0;
}


int test284() {
    int x = 62;
    int result = x % 10 * 10 + x / 10;
    std::cout << result << '\n';
    return 0;
}


int test285() {
    int result = 0;
    for (int i = 1; i < 12; i++) {
        if (i == 7) break;
        result = i;
    }
    std::cout << result << '\n';
    return 0;
}


int test286() {
    int result = 3;
    for (int i = 0; i < 4; i++) {
        result *= 2;
    }
    std::cout << result << '\n';
    return 0;
}


int test287() {
    int result = 0;
    for (int i = 1; i < 3; i++) {
        result += i * i;
    }
    std::cout << result << '\n';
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