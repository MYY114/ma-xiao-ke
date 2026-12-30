using System;
class Program { static void Main() { var s=new System.IO.StringWriter(); Console.SetOut(s);
s.GetStringBuilder().Clear(); Test0.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="Hello, world!")throw new System.Exception("Mismatch 0");
s.GetStringBuilder().Clear(); Test1.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="10")throw new System.Exception("Mismatch 1");
s.GetStringBuilder().Clear(); Test2.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="7.5")throw new System.Exception("Mismatch 2");
s.GetStringBuilder().Clear(); Test3.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="3\n2")throw new System.Exception("Mismatch 3");
s.GetStringBuilder().Clear(); Test4.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="pass")throw new System.Exception("Mismatch 4");
s.GetStringBuilder().Clear(); Test5.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="1")throw new System.Exception("Mismatch 5");
s.GetStringBuilder().Clear(); Test6.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="0\n1\n2")throw new System.Exception("Mismatch 6");
s.GetStringBuilder().Clear(); Test7.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="3\n2\n1")throw new System.Exception("Mismatch 7");
s.GetStringBuilder().Clear(); Test8.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="1\n3")throw new System.Exception("Mismatch 8");
s.GetStringBuilder().Clear(); Test9.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="8")throw new System.Exception("Mismatch 9");
s.GetStringBuilder().Clear(); Test10.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="5")throw new System.Exception("Mismatch 10");
s.GetStringBuilder().Clear(); Test11.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="13")throw new System.Exception("Mismatch 11");
s.GetStringBuilder().Clear(); Test12.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="Milo has 4 stars")throw new System.Exception("Mismatch 12");
s.GetStringBuilder().Clear(); Test13.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="0")throw new System.Exception("Mismatch 13");
s.GetStringBuilder().Clear(); Test14.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="5")throw new System.Exception("Mismatch 14");
s.GetStringBuilder().Clear(); Test15.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="code")throw new System.Exception("Mismatch 15");
s.GetStringBuilder().Clear(); Test16.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="5")throw new System.Exception("Mismatch 16");
s.GetStringBuilder().Clear(); Test17.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="12")throw new System.Exception("Mismatch 17");
s.GetStringBuilder().Clear(); Test18.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="4")throw new System.Exception("Mismatch 18");
s.GetStringBuilder().Clear(); Test19.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="1")throw new System.Exception("Mismatch 19");
s.GetStringBuilder().Clear(); Test20.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="20")throw new System.Exception("Mismatch 20");
s.GetStringBuilder().Clear(); Test21.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="10")throw new System.Exception("Mismatch 21");
s.GetStringBuilder().Clear(); Test22.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="7")throw new System.Exception("Mismatch 22");
s.GetStringBuilder().Clear(); Test23.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="6")throw new System.Exception("Mismatch 23");
s.GetStringBuilder().Clear(); Test24.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="36")throw new System.Exception("Mismatch 24");
s.GetStringBuilder().Clear(); Test25.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="3")throw new System.Exception("Mismatch 25");
s.GetStringBuilder().Clear(); Test26.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="9")throw new System.Exception("Mismatch 26");
s.GetStringBuilder().Clear(); Test27.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="2")throw new System.Exception("Mismatch 27");
s.GetStringBuilder().Clear(); Test28.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="18")throw new System.Exception("Mismatch 28");
s.GetStringBuilder().Clear(); Test29.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="17")throw new System.Exception("Mismatch 29");
s.GetStringBuilder().Clear(); Test30.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="7")throw new System.Exception("Mismatch 30");
s.GetStringBuilder().Clear(); Test31.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="6")throw new System.Exception("Mismatch 31");
s.GetStringBuilder().Clear(); Test32.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="46")throw new System.Exception("Mismatch 32");
s.GetStringBuilder().Clear(); Test33.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="3")throw new System.Exception("Mismatch 33");
s.GetStringBuilder().Clear(); Test34.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="32")throw new System.Exception("Mismatch 34");
s.GetStringBuilder().Clear(); Test35.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="30")throw new System.Exception("Mismatch 35");
s.GetStringBuilder().Clear(); Test36.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="6")throw new System.Exception("Mismatch 36");
s.GetStringBuilder().Clear(); Test37.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="1")throw new System.Exception("Mismatch 37");
s.GetStringBuilder().Clear(); Test38.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="18")throw new System.Exception("Mismatch 38");
s.GetStringBuilder().Clear(); Test39.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="11")throw new System.Exception("Mismatch 39");
s.GetStringBuilder().Clear(); Test40.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="2")throw new System.Exception("Mismatch 40");
s.GetStringBuilder().Clear(); Test41.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="8")throw new System.Exception("Mismatch 41");
s.GetStringBuilder().Clear(); Test42.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="15")throw new System.Exception("Mismatch 42");
s.GetStringBuilder().Clear(); Test43.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="2")throw new System.Exception("Mismatch 43");
s.GetStringBuilder().Clear(); Test44.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="8")throw new System.Exception("Mismatch 44");
s.GetStringBuilder().Clear(); Test45.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="3")throw new System.Exception("Mismatch 45");
s.GetStringBuilder().Clear(); Test46.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="14")throw new System.Exception("Mismatch 46");
s.GetStringBuilder().Clear(); Test47.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="33")throw new System.Exception("Mismatch 47");
s.GetStringBuilder().Clear(); Test48.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="4")throw new System.Exception("Mismatch 48");
s.GetStringBuilder().Clear(); Test49.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="12")throw new System.Exception("Mismatch 49");
s.GetStringBuilder().Clear(); Test50.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="38")throw new System.Exception("Mismatch 50");
s.GetStringBuilder().Clear(); Test51.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="5")throw new System.Exception("Mismatch 51");
s.GetStringBuilder().Clear(); Test52.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="64")throw new System.Exception("Mismatch 52");
s.GetStringBuilder().Clear(); Test53.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="14")throw new System.Exception("Mismatch 53");
s.GetStringBuilder().Clear(); Test54.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="8")throw new System.Exception("Mismatch 54");
s.GetStringBuilder().Clear(); Test55.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="1")throw new System.Exception("Mismatch 55");
s.GetStringBuilder().Clear(); Test56.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="20")throw new System.Exception("Mismatch 56");
s.GetStringBuilder().Clear(); Test57.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="7")throw new System.Exception("Mismatch 57");
s.GetStringBuilder().Clear(); Test58.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="6")throw new System.Exception("Mismatch 58");
s.GetStringBuilder().Clear(); Test59.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="5")throw new System.Exception("Mismatch 59");
s.GetStringBuilder().Clear(); Test60.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="28")throw new System.Exception("Mismatch 60");
s.GetStringBuilder().Clear(); Test61.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="4")throw new System.Exception("Mismatch 61");
s.GetStringBuilder().Clear(); Test62.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="9")throw new System.Exception("Mismatch 62");
s.GetStringBuilder().Clear(); Test63.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="2")throw new System.Exception("Mismatch 63");
s.GetStringBuilder().Clear(); Test64.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="17")throw new System.Exception("Mismatch 64");
s.GetStringBuilder().Clear(); Test65.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="13")throw new System.Exception("Mismatch 65");
s.GetStringBuilder().Clear(); Test66.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="6")throw new System.Exception("Mismatch 66");
s.GetStringBuilder().Clear(); Test67.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="6")throw new System.Exception("Mismatch 67");
s.GetStringBuilder().Clear(); Test68.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="27")throw new System.Exception("Mismatch 68");
s.GetStringBuilder().Clear(); Test69.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="7")throw new System.Exception("Mismatch 69");
s.GetStringBuilder().Clear(); Test70.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="48")throw new System.Exception("Mismatch 70");
s.GetStringBuilder().Clear(); Test71.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="5")throw new System.Exception("Mismatch 71");
s.GetStringBuilder().Clear(); Test72.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="5")throw new System.Exception("Mismatch 72");
s.GetStringBuilder().Clear(); Test73.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="1")throw new System.Exception("Mismatch 73");
s.GetStringBuilder().Clear(); Test74.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="12")throw new System.Exception("Mismatch 74");
s.GetStringBuilder().Clear(); Test75.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="11")throw new System.Exception("Mismatch 75");
s.GetStringBuilder().Clear(); Test76.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="2")throw new System.Exception("Mismatch 76");
s.GetStringBuilder().Clear(); Test77.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="7")throw new System.Exception("Mismatch 77");
s.GetStringBuilder().Clear(); Test78.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="10")throw new System.Exception("Mismatch 78");
s.GetStringBuilder().Clear(); Test79.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="3")throw new System.Exception("Mismatch 79");
s.GetStringBuilder().Clear(); Test80.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="10")throw new System.Exception("Mismatch 80");
s.GetStringBuilder().Clear(); Test81.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="3")throw new System.Exception("Mismatch 81");
s.GetStringBuilder().Clear(); Test82.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="10")throw new System.Exception("Mismatch 82");
s.GetStringBuilder().Clear(); Test83.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="24")throw new System.Exception("Mismatch 83");
s.GetStringBuilder().Clear(); Test84.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="8")throw new System.Exception("Mismatch 84");
s.GetStringBuilder().Clear(); Test85.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="12")throw new System.Exception("Mismatch 85");
s.GetStringBuilder().Clear(); Test86.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="47")throw new System.Exception("Mismatch 86");
s.GetStringBuilder().Clear(); Test87.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="4")throw new System.Exception("Mismatch 87");
s.GetStringBuilder().Clear(); Test88.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="32")throw new System.Exception("Mismatch 88");
s.GetStringBuilder().Clear(); Test89.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="30")throw new System.Exception("Mismatch 89");
s.GetStringBuilder().Clear(); Test90.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="7")throw new System.Exception("Mismatch 90");
s.GetStringBuilder().Clear(); Test91.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="1")throw new System.Exception("Mismatch 91");
s.GetStringBuilder().Clear(); Test92.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="20")throw new System.Exception("Mismatch 92");
s.GetStringBuilder().Clear(); Test93.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="7")throw new System.Exception("Mismatch 93");
s.GetStringBuilder().Clear(); Test94.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="2")throw new System.Exception("Mismatch 94");
s.GetStringBuilder().Clear(); Test95.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="9")throw new System.Exception("Mismatch 95");
s.GetStringBuilder().Clear(); Test96.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="21")throw new System.Exception("Mismatch 96");
s.GetStringBuilder().Clear(); Test97.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="2")throw new System.Exception("Mismatch 97");
s.GetStringBuilder().Clear(); Test98.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="9")throw new System.Exception("Mismatch 98");
s.GetStringBuilder().Clear(); Test99.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="4")throw new System.Exception("Mismatch 99");
s.GetStringBuilder().Clear(); Test100.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="16")throw new System.Exception("Mismatch 100");
s.GetStringBuilder().Clear(); Test101.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="7")throw new System.Exception("Mismatch 101");
s.GetStringBuilder().Clear(); Test102.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="5")throw new System.Exception("Mismatch 102");
s.GetStringBuilder().Clear(); Test103.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="20")throw new System.Exception("Mismatch 103");
s.GetStringBuilder().Clear(); Test104.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="37")throw new System.Exception("Mismatch 104");
s.GetStringBuilder().Clear(); Test105.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="6")throw new System.Exception("Mismatch 105");
s.GetStringBuilder().Clear(); Test106.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="64")throw new System.Exception("Mismatch 106");
s.GetStringBuilder().Clear(); Test107.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="14")throw new System.Exception("Mismatch 107");
s.GetStringBuilder().Clear(); Test108.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="4")throw new System.Exception("Mismatch 108");
s.GetStringBuilder().Clear(); Test109.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="1")throw new System.Exception("Mismatch 109");
s.GetStringBuilder().Clear(); Test110.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="22")throw new System.Exception("Mismatch 110");
s.GetStringBuilder().Clear(); Test111.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="8")throw new System.Exception("Mismatch 111");
s.GetStringBuilder().Clear(); Test112.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="2")throw new System.Exception("Mismatch 112");
s.GetStringBuilder().Clear(); Test113.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="6")throw new System.Exception("Mismatch 113");
s.GetStringBuilder().Clear(); Test114.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="36")throw new System.Exception("Mismatch 114");
s.GetStringBuilder().Clear(); Test115.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="4")throw new System.Exception("Mismatch 115");
s.GetStringBuilder().Clear(); Test116.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="10")throw new System.Exception("Mismatch 116");
s.GetStringBuilder().Clear(); Test117.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="2")throw new System.Exception("Mismatch 117");
s.GetStringBuilder().Clear(); Test118.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="19")throw new System.Exception("Mismatch 118");
s.GetStringBuilder().Clear(); Test119.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="19")throw new System.Exception("Mismatch 119");
s.GetStringBuilder().Clear(); Test120.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="7")throw new System.Exception("Mismatch 120");
s.GetStringBuilder().Clear(); Test121.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="6")throw new System.Exception("Mismatch 121");
s.GetStringBuilder().Clear(); Test122.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="28")throw new System.Exception("Mismatch 122");
s.GetStringBuilder().Clear(); Test123.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="3")throw new System.Exception("Mismatch 123");
s.GetStringBuilder().Clear(); Test124.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="48")throw new System.Exception("Mismatch 124");
s.GetStringBuilder().Clear(); Test125.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="5")throw new System.Exception("Mismatch 125");
s.GetStringBuilder().Clear(); Test126.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="6")throw new System.Exception("Mismatch 126");
s.GetStringBuilder().Clear(); Test127.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="1")throw new System.Exception("Mismatch 127");
s.GetStringBuilder().Clear(); Test128.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="14")throw new System.Exception("Mismatch 128");
s.GetStringBuilder().Clear(); Test129.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="12")throw new System.Exception("Mismatch 129");
s.GetStringBuilder().Clear(); Test130.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="3")throw new System.Exception("Mismatch 130");
s.GetStringBuilder().Clear(); Test131.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="8")throw new System.Exception("Mismatch 131");
s.GetStringBuilder().Clear(); Test132.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="15")throw new System.Exception("Mismatch 132");
s.GetStringBuilder().Clear(); Test133.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="3")throw new System.Exception("Mismatch 133");
s.GetStringBuilder().Clear(); Test134.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="6")throw new System.Exception("Mismatch 134");
s.GetStringBuilder().Clear(); Test135.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="3")throw new System.Exception("Mismatch 135");
s.GetStringBuilder().Clear(); Test136.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="12")throw new System.Exception("Mismatch 136");
s.GetStringBuilder().Clear(); Test137.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="32")throw new System.Exception("Mismatch 137");
s.GetStringBuilder().Clear(); Test138.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="4")throw new System.Exception("Mismatch 138");
s.GetStringBuilder().Clear(); Test139.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="12")throw new System.Exception("Mismatch 139");
s.GetStringBuilder().Clear(); Test140.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="48")throw new System.Exception("Mismatch 140");
s.GetStringBuilder().Clear(); Test141.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="5")throw new System.Exception("Mismatch 141");
s.GetStringBuilder().Clear(); Test142.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="32")throw new System.Exception("Mismatch 142");
s.GetStringBuilder().Clear(); Test143.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="30")throw new System.Exception("Mismatch 143");
s.GetStringBuilder().Clear(); Test144.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="8")throw new System.Exception("Mismatch 144");
s.GetStringBuilder().Clear(); Test145.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="1")throw new System.Exception("Mismatch 145");
s.GetStringBuilder().Clear(); Test146.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="22")throw new System.Exception("Mismatch 146");
s.GetStringBuilder().Clear(); Test147.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="8")throw new System.Exception("Mismatch 147");
s.GetStringBuilder().Clear(); Test148.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="1")throw new System.Exception("Mismatch 148");
s.GetStringBuilder().Clear(); Test149.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="5")throw new System.Exception("Mismatch 149");
s.GetStringBuilder().Clear(); Test150.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="28")throw new System.Exception("Mismatch 150");
s.GetStringBuilder().Clear(); Test151.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="2")throw new System.Exception("Mismatch 151");
s.GetStringBuilder().Clear(); Test152.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="10")throw new System.Exception("Mismatch 152");
s.GetStringBuilder().Clear(); Test153.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="2")throw new System.Exception("Mismatch 153");
s.GetStringBuilder().Clear(); Test154.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="18")throw new System.Exception("Mismatch 154");
s.GetStringBuilder().Clear(); Test155.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="12")throw new System.Exception("Mismatch 155");
s.GetStringBuilder().Clear(); Test156.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="6")throw new System.Exception("Mismatch 156");
s.GetStringBuilder().Clear(); Test157.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="6")throw new System.Exception("Mismatch 157");
s.GetStringBuilder().Clear(); Test158.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="38")throw new System.Exception("Mismatch 158");
s.GetStringBuilder().Clear(); Test159.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="7")throw new System.Exception("Mismatch 159");
s.GetStringBuilder().Clear(); Test160.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="64")throw new System.Exception("Mismatch 160");
s.GetStringBuilder().Clear(); Test161.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="14")throw new System.Exception("Mismatch 161");
s.GetStringBuilder().Clear(); Test162.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="5")throw new System.Exception("Mismatch 162");
s.GetStringBuilder().Clear(); Test163.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="1")throw new System.Exception("Mismatch 163");
s.GetStringBuilder().Clear(); Test164.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="14")throw new System.Exception("Mismatch 164");
s.GetStringBuilder().Clear(); Test165.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="9")throw new System.Exception("Mismatch 165");
s.GetStringBuilder().Clear(); Test166.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="4")throw new System.Exception("Mismatch 166");
s.GetStringBuilder().Clear(); Test167.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="7")throw new System.Exception("Mismatch 167");
s.GetStringBuilder().Clear(); Test168.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="10")throw new System.Exception("Mismatch 168");
s.GetStringBuilder().Clear(); Test169.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="4")throw new System.Exception("Mismatch 169");
s.GetStringBuilder().Clear(); Test170.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="11")throw new System.Exception("Mismatch 170");
s.GetStringBuilder().Clear(); Test171.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="3")throw new System.Exception("Mismatch 171");
s.GetStringBuilder().Clear(); Test172.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="11")throw new System.Exception("Mismatch 172");
s.GetStringBuilder().Clear(); Test173.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="26")throw new System.Exception("Mismatch 173");
s.GetStringBuilder().Clear(); Test174.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="8")throw new System.Exception("Mismatch 174");
s.GetStringBuilder().Clear(); Test175.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="12")throw new System.Exception("Mismatch 175");
s.GetStringBuilder().Clear(); Test176.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="29")throw new System.Exception("Mismatch 176");
s.GetStringBuilder().Clear(); Test177.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="4")throw new System.Exception("Mismatch 177");
s.GetStringBuilder().Clear(); Test178.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="48")throw new System.Exception("Mismatch 178");
s.GetStringBuilder().Clear(); Test179.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="5")throw new System.Exception("Mismatch 179");
s.GetStringBuilder().Clear(); Test180.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="7")throw new System.Exception("Mismatch 180");
s.GetStringBuilder().Clear(); Test181.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="1")throw new System.Exception("Mismatch 181");
s.GetStringBuilder().Clear(); Test182.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="16")throw new System.Exception("Mismatch 182");
s.GetStringBuilder().Clear(); Test183.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="8")throw new System.Exception("Mismatch 183");
s.GetStringBuilder().Clear(); Test184.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="1")throw new System.Exception("Mismatch 184");
s.GetStringBuilder().Clear(); Test185.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="9")throw new System.Exception("Mismatch 185");
s.GetStringBuilder().Clear(); Test186.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="21")throw new System.Exception("Mismatch 186");
s.GetStringBuilder().Clear(); Test187.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="3")throw new System.Exception("Mismatch 187");
s.GetStringBuilder().Clear(); Test188.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="7")throw new System.Exception("Mismatch 188");
s.GetStringBuilder().Clear(); Test189.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="4")throw new System.Exception("Mismatch 189");
s.GetStringBuilder().Clear(); Test190.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="14")throw new System.Exception("Mismatch 190");
s.GetStringBuilder().Clear(); Test191.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="6")throw new System.Exception("Mismatch 191");
s.GetStringBuilder().Clear(); Test192.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="5")throw new System.Exception("Mismatch 192");
s.GetStringBuilder().Clear(); Test193.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="20")throw new System.Exception("Mismatch 193");
s.GetStringBuilder().Clear(); Test194.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="48")throw new System.Exception("Mismatch 194");
s.GetStringBuilder().Clear(); Test195.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="6")throw new System.Exception("Mismatch 195");
s.GetStringBuilder().Clear(); Test196.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="32")throw new System.Exception("Mismatch 196");
s.GetStringBuilder().Clear(); Test197.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="30")throw new System.Exception("Mismatch 197");
s.GetStringBuilder().Clear(); Test198.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="4")throw new System.Exception("Mismatch 198");
s.GetStringBuilder().Clear(); Test199.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="1")throw new System.Exception("Mismatch 199");
s.GetStringBuilder().Clear(); Test200.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="24")throw new System.Exception("Mismatch 200");
s.GetStringBuilder().Clear(); Test201.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="9")throw new System.Exception("Mismatch 201");
s.GetStringBuilder().Clear(); Test202.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="9")throw new System.Exception("Mismatch 202");
s.GetStringBuilder().Clear(); Test203.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="6")throw new System.Exception("Mismatch 203");
s.GetStringBuilder().Clear(); Test204.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="36")throw new System.Exception("Mismatch 204");
s.GetStringBuilder().Clear(); Test205.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="2")throw new System.Exception("Mismatch 205");
s.GetStringBuilder().Clear(); Test206.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="11")throw new System.Exception("Mismatch 206");
s.GetStringBuilder().Clear(); Test207.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="2")throw new System.Exception("Mismatch 207");
s.GetStringBuilder().Clear(); Test208.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="20")throw new System.Exception("Mismatch 208");
s.GetStringBuilder().Clear(); Test209.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="18")throw new System.Exception("Mismatch 209");
s.GetStringBuilder().Clear(); Test210.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="7")throw new System.Exception("Mismatch 210");
s.GetStringBuilder().Clear(); Test211.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="6")throw new System.Exception("Mismatch 211");
s.GetStringBuilder().Clear(); Test212.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="39")throw new System.Exception("Mismatch 212");
s.GetStringBuilder().Clear(); Test213.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="3")throw new System.Exception("Mismatch 213");
s.GetStringBuilder().Clear(); Test214.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="64")throw new System.Exception("Mismatch 214");
s.GetStringBuilder().Clear(); Test215.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="14")throw new System.Exception("Mismatch 215");
s.GetStringBuilder().Clear(); Test216.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="6")throw new System.Exception("Mismatch 216");
s.GetStringBuilder().Clear(); Test217.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="1")throw new System.Exception("Mismatch 217");
s.GetStringBuilder().Clear(); Test218.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="16")throw new System.Exception("Mismatch 218");
s.GetStringBuilder().Clear(); Test219.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="10")throw new System.Exception("Mismatch 219");
s.GetStringBuilder().Clear(); Test220.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="1")throw new System.Exception("Mismatch 220");
s.GetStringBuilder().Clear(); Test221.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="8")throw new System.Exception("Mismatch 221");
s.GetStringBuilder().Clear(); Test222.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="15")throw new System.Exception("Mismatch 222");
s.GetStringBuilder().Clear(); Test223.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="4")throw new System.Exception("Mismatch 223");
s.GetStringBuilder().Clear(); Test224.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="7")throw new System.Exception("Mismatch 224");
s.GetStringBuilder().Clear(); Test225.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="3")throw new System.Exception("Mismatch 225");
s.GetStringBuilder().Clear(); Test226.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="13")throw new System.Exception("Mismatch 226");
s.GetStringBuilder().Clear(); Test227.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="34")throw new System.Exception("Mismatch 227");
s.GetStringBuilder().Clear(); Test228.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="4")throw new System.Exception("Mismatch 228");
s.GetStringBuilder().Clear(); Test229.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="12")throw new System.Exception("Mismatch 229");
s.GetStringBuilder().Clear(); Test230.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="28")throw new System.Exception("Mismatch 230");
s.GetStringBuilder().Clear(); Test231.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="5")throw new System.Exception("Mismatch 231");
s.GetStringBuilder().Clear(); Test232.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="48")throw new System.Exception("Mismatch 232");
s.GetStringBuilder().Clear(); Test233.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="5")throw new System.Exception("Mismatch 233");
s.GetStringBuilder().Clear(); Test234.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="8")throw new System.Exception("Mismatch 234");
s.GetStringBuilder().Clear(); Test235.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="1")throw new System.Exception("Mismatch 235");
s.GetStringBuilder().Clear(); Test236.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="18")throw new System.Exception("Mismatch 236");
s.GetStringBuilder().Clear(); Test237.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="9")throw new System.Exception("Mismatch 237");
s.GetStringBuilder().Clear(); Test238.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="9")throw new System.Exception("Mismatch 238");
s.GetStringBuilder().Clear(); Test239.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="5")throw new System.Exception("Mismatch 239");
s.GetStringBuilder().Clear(); Test240.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="28")throw new System.Exception("Mismatch 240");
s.GetStringBuilder().Clear(); Test241.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="3")throw new System.Exception("Mismatch 241");
s.GetStringBuilder().Clear(); Test242.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="8")throw new System.Exception("Mismatch 242");
s.GetStringBuilder().Clear(); Test243.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="2")throw new System.Exception("Mismatch 243");
s.GetStringBuilder().Clear(); Test244.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="16")throw new System.Exception("Mismatch 244");
s.GetStringBuilder().Clear(); Test245.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="11")throw new System.Exception("Mismatch 245");
s.GetStringBuilder().Clear(); Test246.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="6")throw new System.Exception("Mismatch 246");
s.GetStringBuilder().Clear(); Test247.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="6")throw new System.Exception("Mismatch 247");
s.GetStringBuilder().Clear(); Test248.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="49")throw new System.Exception("Mismatch 248");
s.GetStringBuilder().Clear(); Test249.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="7")throw new System.Exception("Mismatch 249");
s.GetStringBuilder().Clear(); Test250.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="32")throw new System.Exception("Mismatch 250");
s.GetStringBuilder().Clear(); Test251.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="30")throw new System.Exception("Mismatch 251");
s.GetStringBuilder().Clear(); Test252.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="5")throw new System.Exception("Mismatch 252");
s.GetStringBuilder().Clear(); Test253.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="1")throw new System.Exception("Mismatch 253");
s.GetStringBuilder().Clear(); Test254.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="16")throw new System.Exception("Mismatch 254");
s.GetStringBuilder().Clear(); Test255.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="10")throw new System.Exception("Mismatch 255");
s.GetStringBuilder().Clear(); Test256.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="8")throw new System.Exception("Mismatch 256");
s.GetStringBuilder().Clear(); Test257.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="7")throw new System.Exception("Mismatch 257");
s.GetStringBuilder().Clear(); Test258.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="10")throw new System.Exception("Mismatch 258");
s.GetStringBuilder().Clear(); Test259.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="2")throw new System.Exception("Mismatch 259");
s.GetStringBuilder().Clear(); Test260.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="12")throw new System.Exception("Mismatch 260");
s.GetStringBuilder().Clear(); Test261.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="3")throw new System.Exception("Mismatch 261");
s.GetStringBuilder().Clear(); Test262.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="12")throw new System.Exception("Mismatch 262");
s.GetStringBuilder().Clear(); Test263.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="25")throw new System.Exception("Mismatch 263");
s.GetStringBuilder().Clear(); Test264.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="8")throw new System.Exception("Mismatch 264");
s.GetStringBuilder().Clear(); Test265.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="12")throw new System.Exception("Mismatch 265");
s.GetStringBuilder().Clear(); Test266.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="37")throw new System.Exception("Mismatch 266");
s.GetStringBuilder().Clear(); Test267.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="4")throw new System.Exception("Mismatch 267");
s.GetStringBuilder().Clear(); Test268.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="64")throw new System.Exception("Mismatch 268");
s.GetStringBuilder().Clear(); Test269.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="14")throw new System.Exception("Mismatch 269");
s.GetStringBuilder().Clear(); Test270.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="7")throw new System.Exception("Mismatch 270");
s.GetStringBuilder().Clear(); Test271.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="1")throw new System.Exception("Mismatch 271");
s.GetStringBuilder().Clear(); Test272.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="18")throw new System.Exception("Mismatch 272");
s.GetStringBuilder().Clear(); Test273.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="6")throw new System.Exception("Mismatch 273");
s.GetStringBuilder().Clear(); Test274.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="9")throw new System.Exception("Mismatch 274");
s.GetStringBuilder().Clear(); Test275.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="9")throw new System.Exception("Mismatch 275");
s.GetStringBuilder().Clear(); Test276.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="21")throw new System.Exception("Mismatch 276");
s.GetStringBuilder().Clear(); Test277.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="4")throw new System.Exception("Mismatch 277");
s.GetStringBuilder().Clear(); Test278.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="8")throw new System.Exception("Mismatch 278");
s.GetStringBuilder().Clear(); Test279.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="4")throw new System.Exception("Mismatch 279");
s.GetStringBuilder().Clear(); Test280.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="15")throw new System.Exception("Mismatch 280");
s.GetStringBuilder().Clear(); Test281.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="8")throw new System.Exception("Mismatch 281");
s.GetStringBuilder().Clear(); Test282.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="5")throw new System.Exception("Mismatch 282");
s.GetStringBuilder().Clear(); Test283.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="20")throw new System.Exception("Mismatch 283");
s.GetStringBuilder().Clear(); Test284.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="26")throw new System.Exception("Mismatch 284");
s.GetStringBuilder().Clear(); Test285.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="6")throw new System.Exception("Mismatch 285");
s.GetStringBuilder().Clear(); Test286.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="48")throw new System.Exception("Mismatch 286");
s.GetStringBuilder().Clear(); Test287.Run.Demo(); if(s.ToString().Replace("\r","").Trim()!="5")throw new System.Exception("Mismatch 287");}}
namespace Test0 {
using System;
public class Run {public static void Demo(){
Console.WriteLine("Hello, world!");
}}

}
namespace Test1 {
using System;
public class Run {public static void Demo(){
int score = 6;
score = score + 4;
Console.WriteLine(score);
}}

}
namespace Test2 {
using System;
public class Run {public static void Demo(){
int count = 3;
double length = 2.5;
var total = count * length;
Console.WriteLine(total);
}}

}
namespace Test3 {
using System;
public class Run {public static void Demo(){
int coins = 17;
Console.WriteLine(coins / 5);
Console.WriteLine(coins % 5);
}}

}
namespace Test4 {
using System;
public class Run {public static void Demo(){
int score = 60;
if (score >= 60) {
    Console.WriteLine("pass");
} else {
    Console.WriteLine("retry");
}
}}

}
namespace Test5 {
using System;
public class Run {public static void Demo(){
int hour = 12;
Console.WriteLine(((hour >= 9 && hour < 17) ? 1 : 0));
}}

}
namespace Test6 {
using System;
public class Run {public static void Demo(){
for (int i = 0; i < 3; i++) {
    Console.WriteLine(i);
}
}}

}
namespace Test7 {
using System;
public class Run {public static void Demo(){
int n = 3;
while (n > 0) {
    Console.WriteLine(n);
    n -= 1;
}
}}

}
namespace Test8 {
using System;
public class Run {public static void Demo(){
for (int i = 1; i < 6; i++) {
    if (i == 2) continue;
    if (i == 4) break;
    Console.WriteLine(i);
}
}}

}
namespace Test9 {
using System;
public class Run {public static void Demo(){
Console.WriteLine(Twice(4));

static int Twice(int x) {
    return x * 2;
}
}}

}
namespace Test10 {
using System;
public class Run {public static void Demo(){
int[] a = { 8, 5, 9 };
Console.WriteLine(a[1]);
}}

}
namespace Test11 {
using System;
public class Run {public static void Demo(){
int[] a = { 2, 4, 7 };
int total = 0;
foreach (int x in a) {
    total += x;
}
Console.WriteLine(total);
}}

}
namespace Test12 {
using System;
public class Run {public static void Demo(){
string name = "Milo";
int n = 3;
Console.WriteLine($"{name} has {n + 1} stars");
}}

}
namespace Test13 {
using System;
public class Run {public static void Demo(){
var a = new Counter();
var b = new Counter();
a.Add();
Console.WriteLine(b.Value);
}}
class Counter {
    public int Value;
    public void Add() { Value++; }
}
}
namespace Test14 {
using System;
public class Run {public static void Demo(){
var p = new Player();
p.Add(5);
p.Add(-2);
Console.WriteLine(p.Score);
}}
class Player {
    public int Score { get; private set; }
    public void Add(int n) {
        if (n > 0) Score += n;
    }
}
}
namespace Test15 {
using System;
using System.Collections.Generic;
public class Run {public static void Demo(){
var tasks = new List<string> { "read", "code" };
tasks.Add("rest");
tasks.Remove("read");
Console.WriteLine(tasks[0]);
}}

}
namespace Test16 {
using System;
using System.Collections.Generic;
public class Run {public static void Demo(){
var bag = new Dictionary<string, int>();
bag["star"] = 2;
bag["star"] += 3;
if (bag.TryGetValue("star", out int n)) {
    Console.WriteLine(n);
}
}}

}
namespace Test17 {
using System;
using System.Linq;
public class Run {public static void Demo(){
int[] changes = { 5, -2, 0, 7 };
int income = changes.Where(x => x > 0).Sum();
Console.WriteLine(income);
}}

}
namespace Test18 {
using System;
public class Run {public static void Demo(){
int x = 8;
int y = 4;
int temp = x;
x = y;
y = temp;
int result = y - x;
Console.WriteLine(result);
}}

}
namespace Test19 {
using System;
public class Run {public static void Demo(){
int count = 22;
int result = count % 3;
Console.WriteLine(result);
}}

}
namespace Test20 {
using System;
public class Run {public static void Demo(){
int result = 8;
result += 2;
result *= 2;
Console.WriteLine(result);
}}

}
namespace Test21 {
using System;
public class Run {public static void Demo(){
int[] a = { 6, 2, 4, 1, 10 };
int result = a[0];
for (int i = 1; i < 5; i++) {
    if (a[i] > result) result = a[i];
}
Console.WriteLine(result);
}}

}
namespace Test22 {
using System;
public class Run {public static void Demo(){
int[] a = { 7, 2, 3, 1, 10 };
int x = 10;
int result = a[x % 5];
Console.WriteLine(result);
}}

}
namespace Test23 {
using System;
public class Run {public static void Demo(){
int x = 11;
int result = 0;
while (x > 0) {
    x -= 2;
    result += 1;
}
Console.WriteLine(result);
}}

}
namespace Test24 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 9; i++) {
    result += i;
}
Console.WriteLine(result);
}}

}
namespace Test25 {
using System;
public class Run {public static void Demo(){
int[] a = { 4, 2, 3, 1, 7 };
int result = 0;
for (int i = 1; i < 5; i++) {
    result += a[i] - a[i - 1];
}
Console.WriteLine(result);
}}

}
namespace Test26 {
using System;
public class Run {public static void Demo(){
int x = 72;
int result = x / 10 + x % 10;
Console.WriteLine(result);
}}

}
namespace Test27 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 5; i++) {
    if (i % 2 == 0) result += i;
    else result -= i;
}
Console.WriteLine(result);
}}

}
namespace Test28 {
using System;
public class Run {public static void Demo(){
int[] a = { 8, 2, 2, 1, 10 };
int result = a[0] + a[4];
Console.WriteLine(result);
}}

}
namespace Test29 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 7; i++) {
    if (i == 4) continue;
    result += i;
}
Console.WriteLine(result);
}}

}
namespace Test30 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 11; i++) {
    if (i >= 3 && i < 10) result += 1;
}
Console.WriteLine(result);
}}

}
namespace Test31 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 6; i++) {
    if (i % 2 == 0) result += i;
}
Console.WriteLine(result);
}}

}
namespace Test32 {
using System;
public class Run {public static void Demo(){
int x = 64;
int result = x % 10 * 10 + x / 10;
Console.WriteLine(result);
}}

}
namespace Test33 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 8; i++) {
    if (i == 4) break;
    result = i;
}
Console.WriteLine(result);
}}

}
namespace Test34 {
using System;
public class Run {public static void Demo(){
int result = 2;
for (int i = 0; i < 4; i++) {
    result *= 2;
}
Console.WriteLine(result);
}}

}
namespace Test35 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 5; i++) {
    result += i * i;
}
Console.WriteLine(result);
}}

}
namespace Test36 {
using System;
public class Run {public static void Demo(){
int x = 9;
int y = 3;
int temp = x;
x = y;
y = temp;
int result = y - x;
Console.WriteLine(result);
}}

}
namespace Test37 {
using System;
public class Run {public static void Demo(){
int count = 9;
int result = count % 2;
Console.WriteLine(result);
}}

}
namespace Test38 {
using System;
public class Run {public static void Demo(){
int result = 5;
result += 4;
result *= 2;
Console.WriteLine(result);
}}

}
namespace Test39 {
using System;
public class Run {public static void Demo(){
int[] a = { 8, 2, 3, 1, 11 };
int result = a[0];
for (int i = 1; i < 5; i++) {
    if (a[i] > result) result = a[i];
}
Console.WriteLine(result);
}}

}
namespace Test40 {
using System;
public class Run {public static void Demo(){
int[] a = { 4, 2, 2, 1, 6 };
int x = 6;
int result = a[x % 5];
Console.WriteLine(result);
}}

}
namespace Test41 {
using System;
public class Run {public static void Demo(){
int x = 29;
int result = 0;
while (x > 0) {
    x -= 4;
    result += 1;
}
Console.WriteLine(result);
}}

}
namespace Test42 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 6; i++) {
    result += i;
}
Console.WriteLine(result);
}}

}
namespace Test43 {
using System;
public class Run {public static void Demo(){
int[] a = { 6, 2, 2, 1, 8 };
int result = 0;
for (int i = 1; i < 5; i++) {
    result += a[i] - a[i - 1];
}
Console.WriteLine(result);
}}

}
namespace Test44 {
using System;
public class Run {public static void Demo(){
int x = 44;
int result = x / 10 + x % 10;
Console.WriteLine(result);
}}

}
namespace Test45 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 7; i++) {
    if (i % 2 == 0) result += i;
    else result -= i;
}
Console.WriteLine(result);
}}

}
namespace Test46 {
using System;
public class Run {public static void Demo(){
int[] a = { 5, 2, 4, 1, 9 };
int result = a[0] + a[4];
Console.WriteLine(result);
}}

}
namespace Test47 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 9; i++) {
    if (i == 3) continue;
    result += i;
}
Console.WriteLine(result);
}}

}
namespace Test48 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 7; i++) {
    if (i >= 2 && i < 6) result += 1;
}
Console.WriteLine(result);
}}

}
namespace Test49 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 8; i++) {
    if (i % 2 == 0) result += i;
}
Console.WriteLine(result);
}}

}
namespace Test50 {
using System;
public class Run {public static void Demo(){
int x = 83;
int result = x % 10 * 10 + x / 10;
Console.WriteLine(result);
}}

}
namespace Test51 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 9; i++) {
    if (i == 6) break;
    result = i;
}
Console.WriteLine(result);
}}

}
namespace Test52 {
using System;
public class Run {public static void Demo(){
int result = 4;
for (int i = 0; i < 4; i++) {
    result *= 2;
}
Console.WriteLine(result);
}}

}
namespace Test53 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 4; i++) {
    result += i * i;
}
Console.WriteLine(result);
}}

}
namespace Test54 {
using System;
public class Run {public static void Demo(){
int x = 10;
int y = 2;
int temp = x;
x = y;
y = temp;
int result = y - x;
Console.WriteLine(result);
}}

}
namespace Test55 {
using System;
public class Run {public static void Demo(){
int count = 25;
int result = count % 4;
Console.WriteLine(result);
}}

}
namespace Test56 {
using System;
public class Run {public static void Demo(){
int result = 7;
result += 3;
result *= 2;
Console.WriteLine(result);
}}

}
namespace Test57 {
using System;
public class Run {public static void Demo(){
int[] a = { 5, 2, 2, 1, 7 };
int result = a[0];
for (int i = 1; i < 5; i++) {
    if (a[i] > result) result = a[i];
}
Console.WriteLine(result);
}}

}
namespace Test58 {
using System;
public class Run {public static void Demo(){
int[] a = { 6, 2, 4, 1, 10 };
int x = 10;
int result = a[x % 5];
Console.WriteLine(result);
}}

}
namespace Test59 {
using System;
public class Run {public static void Demo(){
int x = 13;
int result = 0;
while (x > 0) {
    x -= 3;
    result += 1;
}
Console.WriteLine(result);
}}

}
namespace Test60 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 8; i++) {
    result += i;
}
Console.WriteLine(result);
}}

}
namespace Test61 {
using System;
public class Run {public static void Demo(){
int[] a = { 8, 2, 4, 1, 12 };
int result = 0;
for (int i = 1; i < 5; i++) {
    result += a[i] - a[i - 1];
}
Console.WriteLine(result);
}}

}
namespace Test62 {
using System;
public class Run {public static void Demo(){
int x = 63;
int result = x / 10 + x % 10;
Console.WriteLine(result);
}}

}
namespace Test63 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 5; i++) {
    if (i % 2 == 0) result += i;
    else result -= i;
}
Console.WriteLine(result);
}}

}
namespace Test64 {
using System;
public class Run {public static void Demo(){
int[] a = { 7, 2, 3, 1, 10 };
int result = a[0] + a[4];
Console.WriteLine(result);
}}

}
namespace Test65 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 6; i++) {
    if (i == 2) continue;
    result += i;
}
Console.WriteLine(result);
}}

}
namespace Test66 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 11; i++) {
    if (i >= 4 && i < 10) result += 1;
}
Console.WriteLine(result);
}}

}
namespace Test67 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 5; i++) {
    if (i % 2 == 0) result += i;
}
Console.WriteLine(result);
}}

}
namespace Test68 {
using System;
public class Run {public static void Demo(){
int x = 72;
int result = x % 10 * 10 + x / 10;
Console.WriteLine(result);
}}

}
namespace Test69 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 13; i++) {
    if (i == 8) break;
    result = i;
}
Console.WriteLine(result);
}}

}
namespace Test70 {
using System;
public class Run {public static void Demo(){
int result = 3;
for (int i = 0; i < 4; i++) {
    result *= 2;
}
Console.WriteLine(result);
}}

}
namespace Test71 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 3; i++) {
    result += i * i;
}
Console.WriteLine(result);
}}

}
namespace Test72 {
using System;
public class Run {public static void Demo(){
int x = 9;
int y = 4;
int temp = x;
x = y;
y = temp;
int result = y - x;
Console.WriteLine(result);
}}

}
namespace Test73 {
using System;
public class Run {public static void Demo(){
int count = 25;
int result = count % 3;
Console.WriteLine(result);
}}

}
namespace Test74 {
using System;
public class Run {public static void Demo(){
int result = 4;
result += 2;
result *= 2;
Console.WriteLine(result);
}}

}
namespace Test75 {
using System;
public class Run {public static void Demo(){
int[] a = { 7, 2, 4, 1, 11 };
int result = a[0];
for (int i = 1; i < 5; i++) {
    if (a[i] > result) result = a[i];
}
Console.WriteLine(result);
}}

}
namespace Test76 {
using System;
public class Run {public static void Demo(){
int[] a = { 8, 2, 3, 1, 11 };
int x = 11;
int result = a[x % 5];
Console.WriteLine(result);
}}

}
namespace Test77 {
using System;
public class Run {public static void Demo(){
int x = 13;
int result = 0;
while (x > 0) {
    x -= 2;
    result += 1;
}
Console.WriteLine(result);
}}

}
namespace Test78 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 5; i++) {
    result += i;
}
Console.WriteLine(result);
}}

}
namespace Test79 {
using System;
public class Run {public static void Demo(){
int[] a = { 5, 2, 3, 1, 8 };
int result = 0;
for (int i = 1; i < 5; i++) {
    result += a[i] - a[i - 1];
}
Console.WriteLine(result);
}}

}
namespace Test80 {
using System;
public class Run {public static void Demo(){
int x = 82;
int result = x / 10 + x % 10;
Console.WriteLine(result);
}}

}
namespace Test81 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 7; i++) {
    if (i % 2 == 0) result += i;
    else result -= i;
}
Console.WriteLine(result);
}}

}
namespace Test82 {
using System;
public class Run {public static void Demo(){
int[] a = { 4, 2, 2, 1, 6 };
int result = a[0] + a[4];
Console.WriteLine(result);
}}

}
namespace Test83 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 8; i++) {
    if (i == 4) continue;
    result += i;
}
Console.WriteLine(result);
}}

}
namespace Test84 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 12; i++) {
    if (i >= 3 && i < 11) result += 1;
}
Console.WriteLine(result);
}}

}
namespace Test85 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 7; i++) {
    if (i % 2 == 0) result += i;
}
Console.WriteLine(result);
}}

}
namespace Test86 {
using System;
public class Run {public static void Demo(){
int x = 74;
int result = x % 10 * 10 + x / 10;
Console.WriteLine(result);
}}

}
namespace Test87 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 9; i++) {
    if (i == 5) break;
    result = i;
}
Console.WriteLine(result);
}}

}
namespace Test88 {
using System;
public class Run {public static void Demo(){
int result = 2;
for (int i = 0; i < 4; i++) {
    result *= 2;
}
Console.WriteLine(result);
}}

}
namespace Test89 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 5; i++) {
    result += i * i;
}
Console.WriteLine(result);
}}

}
namespace Test90 {
using System;
public class Run {public static void Demo(){
int x = 10;
int y = 3;
int temp = x;
x = y;
y = temp;
int result = y - x;
Console.WriteLine(result);
}}

}
namespace Test91 {
using System;
public class Run {public static void Demo(){
int count = 11;
int result = count % 2;
Console.WriteLine(result);
}}

}
namespace Test92 {
using System;
public class Run {public static void Demo(){
int result = 6;
result += 4;
result *= 2;
Console.WriteLine(result);
}}

}
namespace Test93 {
using System;
public class Run {public static void Demo(){
int[] a = { 4, 2, 3, 1, 7 };
int result = a[0];
for (int i = 1; i < 5; i++) {
    if (a[i] > result) result = a[i];
}
Console.WriteLine(result);
}}

}
namespace Test94 {
using System;
public class Run {public static void Demo(){
int[] a = { 5, 2, 2, 1, 7 };
int x = 7;
int result = a[x % 5];
Console.WriteLine(result);
}}

}
namespace Test95 {
using System;
public class Run {public static void Demo(){
int x = 33;
int result = 0;
while (x > 0) {
    x -= 4;
    result += 1;
}
Console.WriteLine(result);
}}

}
namespace Test96 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 7; i++) {
    result += i;
}
Console.WriteLine(result);
}}

}
namespace Test97 {
using System;
public class Run {public static void Demo(){
int[] a = { 7, 2, 2, 1, 9 };
int result = 0;
for (int i = 1; i < 5; i++) {
    result += a[i] - a[i - 1];
}
Console.WriteLine(result);
}}

}
namespace Test98 {
using System;
public class Run {public static void Demo(){
int x = 54;
int result = x / 10 + x % 10;
Console.WriteLine(result);
}}

}
namespace Test99 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 9; i++) {
    if (i % 2 == 0) result += i;
    else result -= i;
}
Console.WriteLine(result);
}}

}
namespace Test100 {
using System;
public class Run {public static void Demo(){
int[] a = { 6, 2, 4, 1, 10 };
int result = a[0] + a[4];
Console.WriteLine(result);
}}

}
namespace Test101 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 5; i++) {
    if (i == 3) continue;
    result += i;
}
Console.WriteLine(result);
}}

}
namespace Test102 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 8; i++) {
    if (i >= 2 && i < 7) result += 1;
}
Console.WriteLine(result);
}}

}
namespace Test103 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 9; i++) {
    if (i % 2 == 0) result += i;
}
Console.WriteLine(result);
}}

}
namespace Test104 {
using System;
public class Run {public static void Demo(){
int x = 73;
int result = x % 10 * 10 + x / 10;
Console.WriteLine(result);
}}

}
namespace Test105 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 10; i++) {
    if (i == 7) break;
    result = i;
}
Console.WriteLine(result);
}}

}
namespace Test106 {
using System;
public class Run {public static void Demo(){
int result = 4;
for (int i = 0; i < 4; i++) {
    result *= 2;
}
Console.WriteLine(result);
}}

}
namespace Test107 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 4; i++) {
    result += i * i;
}
Console.WriteLine(result);
}}

}
namespace Test108 {
using System;
public class Run {public static void Demo(){
int x = 6;
int y = 2;
int temp = x;
x = y;
y = temp;
int result = y - x;
Console.WriteLine(result);
}}

}
namespace Test109 {
using System;
public class Run {public static void Demo(){
int count = 29;
int result = count % 4;
Console.WriteLine(result);
}}

}
namespace Test110 {
using System;
public class Run {public static void Demo(){
int result = 8;
result += 3;
result *= 2;
Console.WriteLine(result);
}}

}
namespace Test111 {
using System;
public class Run {public static void Demo(){
int[] a = { 6, 2, 2, 1, 8 };
int result = a[0];
for (int i = 1; i < 5; i++) {
    if (a[i] > result) result = a[i];
}
Console.WriteLine(result);
}}

}
namespace Test112 {
using System;
public class Run {public static void Demo(){
int[] a = { 7, 2, 4, 1, 11 };
int x = 11;
int result = a[x % 5];
Console.WriteLine(result);
}}

}
namespace Test113 {
using System;
public class Run {public static void Demo(){
int x = 16;
int result = 0;
while (x > 0) {
    x -= 3;
    result += 1;
}
Console.WriteLine(result);
}}

}
namespace Test114 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 9; i++) {
    result += i;
}
Console.WriteLine(result);
}}

}
namespace Test115 {
using System;
public class Run {public static void Demo(){
int[] a = { 4, 2, 4, 1, 8 };
int result = 0;
for (int i = 1; i < 5; i++) {
    result += a[i] - a[i - 1];
}
Console.WriteLine(result);
}}

}
namespace Test116 {
using System;
public class Run {public static void Demo(){
int x = 73;
int result = x / 10 + x % 10;
Console.WriteLine(result);
}}

}
namespace Test117 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 5; i++) {
    if (i % 2 == 0) result += i;
    else result -= i;
}
Console.WriteLine(result);
}}

}
namespace Test118 {
using System;
public class Run {public static void Demo(){
int[] a = { 8, 2, 3, 1, 11 };
int result = a[0] + a[4];
Console.WriteLine(result);
}}

}
namespace Test119 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 7; i++) {
    if (i == 2) continue;
    result += i;
}
Console.WriteLine(result);
}}

}
namespace Test120 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 12; i++) {
    if (i >= 4 && i < 11) result += 1;
}
Console.WriteLine(result);
}}

}
namespace Test121 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 6; i++) {
    if (i % 2 == 0) result += i;
}
Console.WriteLine(result);
}}

}
namespace Test122 {
using System;
public class Run {public static void Demo(){
int x = 82;
int result = x % 10 * 10 + x / 10;
Console.WriteLine(result);
}}

}
namespace Test123 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 9; i++) {
    if (i == 4) break;
    result = i;
}
Console.WriteLine(result);
}}

}
namespace Test124 {
using System;
public class Run {public static void Demo(){
int result = 3;
for (int i = 0; i < 4; i++) {
    result *= 2;
}
Console.WriteLine(result);
}}

}
namespace Test125 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 3; i++) {
    result += i * i;
}
Console.WriteLine(result);
}}

}
namespace Test126 {
using System;
public class Run {public static void Demo(){
int x = 10;
int y = 4;
int temp = x;
x = y;
y = temp;
int result = y - x;
Console.WriteLine(result);
}}

}
namespace Test127 {
using System;
public class Run {public static void Demo(){
int count = 13;
int result = count % 3;
Console.WriteLine(result);
}}

}
namespace Test128 {
using System;
public class Run {public static void Demo(){
int result = 5;
result += 2;
result *= 2;
Console.WriteLine(result);
}}

}
namespace Test129 {
using System;
public class Run {public static void Demo(){
int[] a = { 8, 2, 4, 1, 12 };
int result = a[0];
for (int i = 1; i < 5; i++) {
    if (a[i] > result) result = a[i];
}
Console.WriteLine(result);
}}

}
namespace Test130 {
using System;
public class Run {public static void Demo(){
int[] a = { 4, 2, 3, 1, 7 };
int x = 7;
int result = a[x % 5];
Console.WriteLine(result);
}}

}
namespace Test131 {
using System;
public class Run {public static void Demo(){
int x = 15;
int result = 0;
while (x > 0) {
    x -= 2;
    result += 1;
}
Console.WriteLine(result);
}}

}
namespace Test132 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 6; i++) {
    result += i;
}
Console.WriteLine(result);
}}

}
namespace Test133 {
using System;
public class Run {public static void Demo(){
int[] a = { 6, 2, 3, 1, 9 };
int result = 0;
for (int i = 1; i < 5; i++) {
    result += a[i] - a[i - 1];
}
Console.WriteLine(result);
}}

}
namespace Test134 {
using System;
public class Run {public static void Demo(){
int x = 42;
int result = x / 10 + x % 10;
Console.WriteLine(result);
}}

}
namespace Test135 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 7; i++) {
    if (i % 2 == 0) result += i;
    else result -= i;
}
Console.WriteLine(result);
}}

}
namespace Test136 {
using System;
public class Run {public static void Demo(){
int[] a = { 5, 2, 2, 1, 7 };
int result = a[0] + a[4];
Console.WriteLine(result);
}}

}
namespace Test137 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 9; i++) {
    if (i == 4) continue;
    result += i;
}
Console.WriteLine(result);
}}

}
namespace Test138 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 8; i++) {
    if (i >= 3 && i < 7) result += 1;
}
Console.WriteLine(result);
}}

}
namespace Test139 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 8; i++) {
    if (i % 2 == 0) result += i;
}
Console.WriteLine(result);
}}

}
namespace Test140 {
using System;
public class Run {public static void Demo(){
int x = 84;
int result = x % 10 * 10 + x / 10;
Console.WriteLine(result);
}}

}
namespace Test141 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 10; i++) {
    if (i == 6) break;
    result = i;
}
Console.WriteLine(result);
}}

}
namespace Test142 {
using System;
public class Run {public static void Demo(){
int result = 2;
for (int i = 0; i < 4; i++) {
    result *= 2;
}
Console.WriteLine(result);
}}

}
namespace Test143 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 5; i++) {
    result += i * i;
}
Console.WriteLine(result);
}}

}
namespace Test144 {
using System;
public class Run {public static void Demo(){
int x = 11;
int y = 3;
int temp = x;
x = y;
y = temp;
int result = y - x;
Console.WriteLine(result);
}}

}
namespace Test145 {
using System;
public class Run {public static void Demo(){
int count = 13;
int result = count % 2;
Console.WriteLine(result);
}}

}
namespace Test146 {
using System;
public class Run {public static void Demo(){
int result = 7;
result += 4;
result *= 2;
Console.WriteLine(result);
}}

}
namespace Test147 {
using System;
public class Run {public static void Demo(){
int[] a = { 5, 2, 3, 1, 8 };
int result = a[0];
for (int i = 1; i < 5; i++) {
    if (a[i] > result) result = a[i];
}
Console.WriteLine(result);
}}

}
namespace Test148 {
using System;
public class Run {public static void Demo(){
int[] a = { 6, 2, 2, 1, 8 };
int x = 8;
int result = a[x % 5];
Console.WriteLine(result);
}}

}
namespace Test149 {
using System;
public class Run {public static void Demo(){
int x = 17;
int result = 0;
while (x > 0) {
    x -= 4;
    result += 1;
}
Console.WriteLine(result);
}}

}
namespace Test150 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 8; i++) {
    result += i;
}
Console.WriteLine(result);
}}

}
namespace Test151 {
using System;
public class Run {public static void Demo(){
int[] a = { 8, 2, 2, 1, 10 };
int result = 0;
for (int i = 1; i < 5; i++) {
    result += a[i] - a[i - 1];
}
Console.WriteLine(result);
}}

}
namespace Test152 {
using System;
public class Run {public static void Demo(){
int x = 64;
int result = x / 10 + x % 10;
Console.WriteLine(result);
}}

}
namespace Test153 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 5; i++) {
    if (i % 2 == 0) result += i;
    else result -= i;
}
Console.WriteLine(result);
}}

}
namespace Test154 {
using System;
public class Run {public static void Demo(){
int[] a = { 7, 2, 4, 1, 11 };
int result = a[0] + a[4];
Console.WriteLine(result);
}}

}
namespace Test155 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 6; i++) {
    if (i == 3) continue;
    result += i;
}
Console.WriteLine(result);
}}

}
namespace Test156 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 9; i++) {
    if (i >= 2 && i < 8) result += 1;
}
Console.WriteLine(result);
}}

}
namespace Test157 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 5; i++) {
    if (i % 2 == 0) result += i;
}
Console.WriteLine(result);
}}

}
namespace Test158 {
using System;
public class Run {public static void Demo(){
int x = 83;
int result = x % 10 * 10 + x / 10;
Console.WriteLine(result);
}}

}
namespace Test159 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 11; i++) {
    if (i == 8) break;
    result = i;
}
Console.WriteLine(result);
}}

}
namespace Test160 {
using System;
public class Run {public static void Demo(){
int result = 4;
for (int i = 0; i < 4; i++) {
    result *= 2;
}
Console.WriteLine(result);
}}

}
namespace Test161 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 4; i++) {
    result += i * i;
}
Console.WriteLine(result);
}}

}
namespace Test162 {
using System;
public class Run {public static void Demo(){
int x = 7;
int y = 2;
int temp = x;
x = y;
y = temp;
int result = y - x;
Console.WriteLine(result);
}}

}
namespace Test163 {
using System;
public class Run {public static void Demo(){
int count = 33;
int result = count % 4;
Console.WriteLine(result);
}}

}
namespace Test164 {
using System;
public class Run {public static void Demo(){
int result = 4;
result += 3;
result *= 2;
Console.WriteLine(result);
}}

}
namespace Test165 {
using System;
public class Run {public static void Demo(){
int[] a = { 7, 2, 2, 1, 9 };
int result = a[0];
for (int i = 1; i < 5; i++) {
    if (a[i] > result) result = a[i];
}
Console.WriteLine(result);
}}

}
namespace Test166 {
using System;
public class Run {public static void Demo(){
int[] a = { 8, 2, 4, 1, 12 };
int x = 12;
int result = a[x % 5];
Console.WriteLine(result);
}}

}
namespace Test167 {
using System;
public class Run {public static void Demo(){
int x = 19;
int result = 0;
while (x > 0) {
    x -= 3;
    result += 1;
}
Console.WriteLine(result);
}}

}
namespace Test168 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 5; i++) {
    result += i;
}
Console.WriteLine(result);
}}

}
namespace Test169 {
using System;
public class Run {public static void Demo(){
int[] a = { 5, 2, 4, 1, 9 };
int result = 0;
for (int i = 1; i < 5; i++) {
    result += a[i] - a[i - 1];
}
Console.WriteLine(result);
}}

}
namespace Test170 {
using System;
public class Run {public static void Demo(){
int x = 83;
int result = x / 10 + x % 10;
Console.WriteLine(result);
}}

}
namespace Test171 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 7; i++) {
    if (i % 2 == 0) result += i;
    else result -= i;
}
Console.WriteLine(result);
}}

}
namespace Test172 {
using System;
public class Run {public static void Demo(){
int[] a = { 4, 2, 3, 1, 7 };
int result = a[0] + a[4];
Console.WriteLine(result);
}}

}
namespace Test173 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 8; i++) {
    if (i == 2) continue;
    result += i;
}
Console.WriteLine(result);
}}

}
namespace Test174 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 13; i++) {
    if (i >= 4 && i < 12) result += 1;
}
Console.WriteLine(result);
}}

}
namespace Test175 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 7; i++) {
    if (i % 2 == 0) result += i;
}
Console.WriteLine(result);
}}

}
namespace Test176 {
using System;
public class Run {public static void Demo(){
int x = 92;
int result = x % 10 * 10 + x / 10;
Console.WriteLine(result);
}}

}
namespace Test177 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 10; i++) {
    if (i == 5) break;
    result = i;
}
Console.WriteLine(result);
}}

}
namespace Test178 {
using System;
public class Run {public static void Demo(){
int result = 3;
for (int i = 0; i < 4; i++) {
    result *= 2;
}
Console.WriteLine(result);
}}

}
namespace Test179 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 3; i++) {
    result += i * i;
}
Console.WriteLine(result);
}}

}
namespace Test180 {
using System;
public class Run {public static void Demo(){
int x = 11;
int y = 4;
int temp = x;
x = y;
y = temp;
int result = y - x;
Console.WriteLine(result);
}}

}
namespace Test181 {
using System;
public class Run {public static void Demo(){
int count = 16;
int result = count % 3;
Console.WriteLine(result);
}}

}
namespace Test182 {
using System;
public class Run {public static void Demo(){
int result = 6;
result += 2;
result *= 2;
Console.WriteLine(result);
}}

}
namespace Test183 {
using System;
public class Run {public static void Demo(){
int[] a = { 4, 2, 4, 1, 8 };
int result = a[0];
for (int i = 1; i < 5; i++) {
    if (a[i] > result) result = a[i];
}
Console.WriteLine(result);
}}

}
namespace Test184 {
using System;
public class Run {public static void Demo(){
int[] a = { 5, 2, 3, 1, 8 };
int x = 8;
int result = a[x % 5];
Console.WriteLine(result);
}}

}
namespace Test185 {
using System;
public class Run {public static void Demo(){
int x = 17;
int result = 0;
while (x > 0) {
    x -= 2;
    result += 1;
}
Console.WriteLine(result);
}}

}
namespace Test186 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 7; i++) {
    result += i;
}
Console.WriteLine(result);
}}

}
namespace Test187 {
using System;
public class Run {public static void Demo(){
int[] a = { 7, 2, 3, 1, 10 };
int result = 0;
for (int i = 1; i < 5; i++) {
    result += a[i] - a[i - 1];
}
Console.WriteLine(result);
}}

}
namespace Test188 {
using System;
public class Run {public static void Demo(){
int x = 52;
int result = x / 10 + x % 10;
Console.WriteLine(result);
}}

}
namespace Test189 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 9; i++) {
    if (i % 2 == 0) result += i;
    else result -= i;
}
Console.WriteLine(result);
}}

}
namespace Test190 {
using System;
public class Run {public static void Demo(){
int[] a = { 6, 2, 2, 1, 8 };
int result = a[0] + a[4];
Console.WriteLine(result);
}}

}
namespace Test191 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 5; i++) {
    if (i == 4) continue;
    result += i;
}
Console.WriteLine(result);
}}

}
namespace Test192 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 9; i++) {
    if (i >= 3 && i < 8) result += 1;
}
Console.WriteLine(result);
}}

}
namespace Test193 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 9; i++) {
    if (i % 2 == 0) result += i;
}
Console.WriteLine(result);
}}

}
namespace Test194 {
using System;
public class Run {public static void Demo(){
int x = 84;
int result = x % 10 * 10 + x / 10;
Console.WriteLine(result);
}}

}
namespace Test195 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 11; i++) {
    if (i == 7) break;
    result = i;
}
Console.WriteLine(result);
}}

}
namespace Test196 {
using System;
public class Run {public static void Demo(){
int result = 2;
for (int i = 0; i < 4; i++) {
    result *= 2;
}
Console.WriteLine(result);
}}

}
namespace Test197 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 5; i++) {
    result += i * i;
}
Console.WriteLine(result);
}}

}
namespace Test198 {
using System;
public class Run {public static void Demo(){
int x = 7;
int y = 3;
int temp = x;
x = y;
y = temp;
int result = y - x;
Console.WriteLine(result);
}}

}
namespace Test199 {
using System;
public class Run {public static void Demo(){
int count = 15;
int result = count % 2;
Console.WriteLine(result);
}}

}
namespace Test200 {
using System;
public class Run {public static void Demo(){
int result = 8;
result += 4;
result *= 2;
Console.WriteLine(result);
}}

}
namespace Test201 {
using System;
public class Run {public static void Demo(){
int[] a = { 6, 2, 3, 1, 9 };
int result = a[0];
for (int i = 1; i < 5; i++) {
    if (a[i] > result) result = a[i];
}
Console.WriteLine(result);
}}

}
namespace Test202 {
using System;
public class Run {public static void Demo(){
int[] a = { 7, 2, 2, 1, 9 };
int x = 9;
int result = a[x % 5];
Console.WriteLine(result);
}}

}
namespace Test203 {
using System;
public class Run {public static void Demo(){
int x = 21;
int result = 0;
while (x > 0) {
    x -= 4;
    result += 1;
}
Console.WriteLine(result);
}}

}
namespace Test204 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 9; i++) {
    result += i;
}
Console.WriteLine(result);
}}

}
namespace Test205 {
using System;
public class Run {public static void Demo(){
int[] a = { 4, 2, 2, 1, 6 };
int result = 0;
for (int i = 1; i < 5; i++) {
    result += a[i] - a[i - 1];
}
Console.WriteLine(result);
}}

}
namespace Test206 {
using System;
public class Run {public static void Demo(){
int x = 74;
int result = x / 10 + x % 10;
Console.WriteLine(result);
}}

}
namespace Test207 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 5; i++) {
    if (i % 2 == 0) result += i;
    else result -= i;
}
Console.WriteLine(result);
}}

}
namespace Test208 {
using System;
public class Run {public static void Demo(){
int[] a = { 8, 2, 4, 1, 12 };
int result = a[0] + a[4];
Console.WriteLine(result);
}}

}
namespace Test209 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 7; i++) {
    if (i == 3) continue;
    result += i;
}
Console.WriteLine(result);
}}

}
namespace Test210 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 10; i++) {
    if (i >= 2 && i < 9) result += 1;
}
Console.WriteLine(result);
}}

}
namespace Test211 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 6; i++) {
    if (i % 2 == 0) result += i;
}
Console.WriteLine(result);
}}

}
namespace Test212 {
using System;
public class Run {public static void Demo(){
int x = 93;
int result = x % 10 * 10 + x / 10;
Console.WriteLine(result);
}}

}
namespace Test213 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 7; i++) {
    if (i == 4) break;
    result = i;
}
Console.WriteLine(result);
}}

}
namespace Test214 {
using System;
public class Run {public static void Demo(){
int result = 4;
for (int i = 0; i < 4; i++) {
    result *= 2;
}
Console.WriteLine(result);
}}

}
namespace Test215 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 4; i++) {
    result += i * i;
}
Console.WriteLine(result);
}}

}
namespace Test216 {
using System;
public class Run {public static void Demo(){
int x = 8;
int y = 2;
int temp = x;
x = y;
y = temp;
int result = y - x;
Console.WriteLine(result);
}}

}
namespace Test217 {
using System;
public class Run {public static void Demo(){
int count = 17;
int result = count % 4;
Console.WriteLine(result);
}}

}
namespace Test218 {
using System;
public class Run {public static void Demo(){
int result = 5;
result += 3;
result *= 2;
Console.WriteLine(result);
}}

}
namespace Test219 {
using System;
public class Run {public static void Demo(){
int[] a = { 8, 2, 2, 1, 10 };
int result = a[0];
for (int i = 1; i < 5; i++) {
    if (a[i] > result) result = a[i];
}
Console.WriteLine(result);
}}

}
namespace Test220 {
using System;
public class Run {public static void Demo(){
int[] a = { 4, 2, 4, 1, 8 };
int x = 8;
int result = a[x % 5];
Console.WriteLine(result);
}}

}
namespace Test221 {
using System;
public class Run {public static void Demo(){
int x = 22;
int result = 0;
while (x > 0) {
    x -= 3;
    result += 1;
}
Console.WriteLine(result);
}}

}
namespace Test222 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 6; i++) {
    result += i;
}
Console.WriteLine(result);
}}

}
namespace Test223 {
using System;
public class Run {public static void Demo(){
int[] a = { 6, 2, 4, 1, 10 };
int result = 0;
for (int i = 1; i < 5; i++) {
    result += a[i] - a[i - 1];
}
Console.WriteLine(result);
}}

}
namespace Test224 {
using System;
public class Run {public static void Demo(){
int x = 43;
int result = x / 10 + x % 10;
Console.WriteLine(result);
}}

}
namespace Test225 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 7; i++) {
    if (i % 2 == 0) result += i;
    else result -= i;
}
Console.WriteLine(result);
}}

}
namespace Test226 {
using System;
public class Run {public static void Demo(){
int[] a = { 5, 2, 3, 1, 8 };
int result = a[0] + a[4];
Console.WriteLine(result);
}}

}
namespace Test227 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 9; i++) {
    if (i == 2) continue;
    result += i;
}
Console.WriteLine(result);
}}

}
namespace Test228 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 9; i++) {
    if (i >= 4 && i < 8) result += 1;
}
Console.WriteLine(result);
}}

}
namespace Test229 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 8; i++) {
    if (i % 2 == 0) result += i;
}
Console.WriteLine(result);
}}

}
namespace Test230 {
using System;
public class Run {public static void Demo(){
int x = 82;
int result = x % 10 * 10 + x / 10;
Console.WriteLine(result);
}}

}
namespace Test231 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 11; i++) {
    if (i == 6) break;
    result = i;
}
Console.WriteLine(result);
}}

}
namespace Test232 {
using System;
public class Run {public static void Demo(){
int result = 3;
for (int i = 0; i < 4; i++) {
    result *= 2;
}
Console.WriteLine(result);
}}

}
namespace Test233 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 3; i++) {
    result += i * i;
}
Console.WriteLine(result);
}}

}
namespace Test234 {
using System;
public class Run {public static void Demo(){
int x = 12;
int y = 4;
int temp = x;
x = y;
y = temp;
int result = y - x;
Console.WriteLine(result);
}}

}
namespace Test235 {
using System;
public class Run {public static void Demo(){
int count = 19;
int result = count % 3;
Console.WriteLine(result);
}}

}
namespace Test236 {
using System;
public class Run {public static void Demo(){
int result = 7;
result += 2;
result *= 2;
Console.WriteLine(result);
}}

}
namespace Test237 {
using System;
public class Run {public static void Demo(){
int[] a = { 5, 2, 4, 1, 9 };
int result = a[0];
for (int i = 1; i < 5; i++) {
    if (a[i] > result) result = a[i];
}
Console.WriteLine(result);
}}

}
namespace Test238 {
using System;
public class Run {public static void Demo(){
int[] a = { 6, 2, 3, 1, 9 };
int x = 9;
int result = a[x % 5];
Console.WriteLine(result);
}}

}
namespace Test239 {
using System;
public class Run {public static void Demo(){
int x = 9;
int result = 0;
while (x > 0) {
    x -= 2;
    result += 1;
}
Console.WriteLine(result);
}}

}
namespace Test240 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 8; i++) {
    result += i;
}
Console.WriteLine(result);
}}

}
namespace Test241 {
using System;
public class Run {public static void Demo(){
int[] a = { 8, 2, 3, 1, 11 };
int result = 0;
for (int i = 1; i < 5; i++) {
    result += a[i] - a[i - 1];
}
Console.WriteLine(result);
}}

}
namespace Test242 {
using System;
public class Run {public static void Demo(){
int x = 62;
int result = x / 10 + x % 10;
Console.WriteLine(result);
}}

}
namespace Test243 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 5; i++) {
    if (i % 2 == 0) result += i;
    else result -= i;
}
Console.WriteLine(result);
}}

}
namespace Test244 {
using System;
public class Run {public static void Demo(){
int[] a = { 7, 2, 2, 1, 9 };
int result = a[0] + a[4];
Console.WriteLine(result);
}}

}
namespace Test245 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 6; i++) {
    if (i == 4) continue;
    result += i;
}
Console.WriteLine(result);
}}

}
namespace Test246 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 10; i++) {
    if (i >= 3 && i < 9) result += 1;
}
Console.WriteLine(result);
}}

}
namespace Test247 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 5; i++) {
    if (i % 2 == 0) result += i;
}
Console.WriteLine(result);
}}

}
namespace Test248 {
using System;
public class Run {public static void Demo(){
int x = 94;
int result = x % 10 * 10 + x / 10;
Console.WriteLine(result);
}}

}
namespace Test249 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 12; i++) {
    if (i == 8) break;
    result = i;
}
Console.WriteLine(result);
}}

}
namespace Test250 {
using System;
public class Run {public static void Demo(){
int result = 2;
for (int i = 0; i < 4; i++) {
    result *= 2;
}
Console.WriteLine(result);
}}

}
namespace Test251 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 5; i++) {
    result += i * i;
}
Console.WriteLine(result);
}}

}
namespace Test252 {
using System;
public class Run {public static void Demo(){
int x = 8;
int y = 3;
int temp = x;
x = y;
y = temp;
int result = y - x;
Console.WriteLine(result);
}}

}
namespace Test253 {
using System;
public class Run {public static void Demo(){
int count = 17;
int result = count % 2;
Console.WriteLine(result);
}}

}
namespace Test254 {
using System;
public class Run {public static void Demo(){
int result = 4;
result += 4;
result *= 2;
Console.WriteLine(result);
}}

}
namespace Test255 {
using System;
public class Run {public static void Demo(){
int[] a = { 7, 2, 3, 1, 10 };
int result = a[0];
for (int i = 1; i < 5; i++) {
    if (a[i] > result) result = a[i];
}
Console.WriteLine(result);
}}

}
namespace Test256 {
using System;
public class Run {public static void Demo(){
int[] a = { 8, 2, 2, 1, 10 };
int x = 10;
int result = a[x % 5];
Console.WriteLine(result);
}}

}
namespace Test257 {
using System;
public class Run {public static void Demo(){
int x = 25;
int result = 0;
while (x > 0) {
    x -= 4;
    result += 1;
}
Console.WriteLine(result);
}}

}
namespace Test258 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 5; i++) {
    result += i;
}
Console.WriteLine(result);
}}

}
namespace Test259 {
using System;
public class Run {public static void Demo(){
int[] a = { 5, 2, 2, 1, 7 };
int result = 0;
for (int i = 1; i < 5; i++) {
    result += a[i] - a[i - 1];
}
Console.WriteLine(result);
}}

}
namespace Test260 {
using System;
public class Run {public static void Demo(){
int x = 84;
int result = x / 10 + x % 10;
Console.WriteLine(result);
}}

}
namespace Test261 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 7; i++) {
    if (i % 2 == 0) result += i;
    else result -= i;
}
Console.WriteLine(result);
}}

}
namespace Test262 {
using System;
public class Run {public static void Demo(){
int[] a = { 4, 2, 4, 1, 8 };
int result = a[0] + a[4];
Console.WriteLine(result);
}}

}
namespace Test263 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 8; i++) {
    if (i == 3) continue;
    result += i;
}
Console.WriteLine(result);
}}

}
namespace Test264 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 11; i++) {
    if (i >= 2 && i < 10) result += 1;
}
Console.WriteLine(result);
}}

}
namespace Test265 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 7; i++) {
    if (i % 2 == 0) result += i;
}
Console.WriteLine(result);
}}

}
namespace Test266 {
using System;
public class Run {public static void Demo(){
int x = 73;
int result = x % 10 * 10 + x / 10;
Console.WriteLine(result);
}}

}
namespace Test267 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 8; i++) {
    if (i == 5) break;
    result = i;
}
Console.WriteLine(result);
}}

}
namespace Test268 {
using System;
public class Run {public static void Demo(){
int result = 4;
for (int i = 0; i < 4; i++) {
    result *= 2;
}
Console.WriteLine(result);
}}

}
namespace Test269 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 4; i++) {
    result += i * i;
}
Console.WriteLine(result);
}}

}
namespace Test270 {
using System;
public class Run {public static void Demo(){
int x = 9;
int y = 2;
int temp = x;
x = y;
y = temp;
int result = y - x;
Console.WriteLine(result);
}}

}
namespace Test271 {
using System;
public class Run {public static void Demo(){
int count = 21;
int result = count % 4;
Console.WriteLine(result);
}}

}
namespace Test272 {
using System;
public class Run {public static void Demo(){
int result = 6;
result += 3;
result *= 2;
Console.WriteLine(result);
}}

}
namespace Test273 {
using System;
public class Run {public static void Demo(){
int[] a = { 4, 2, 2, 1, 6 };
int result = a[0];
for (int i = 1; i < 5; i++) {
    if (a[i] > result) result = a[i];
}
Console.WriteLine(result);
}}

}
namespace Test274 {
using System;
public class Run {public static void Demo(){
int[] a = { 5, 2, 4, 1, 9 };
int x = 9;
int result = a[x % 5];
Console.WriteLine(result);
}}

}
namespace Test275 {
using System;
public class Run {public static void Demo(){
int x = 25;
int result = 0;
while (x > 0) {
    x -= 3;
    result += 1;
}
Console.WriteLine(result);
}}

}
namespace Test276 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 7; i++) {
    result += i;
}
Console.WriteLine(result);
}}

}
namespace Test277 {
using System;
public class Run {public static void Demo(){
int[] a = { 7, 2, 4, 1, 11 };
int result = 0;
for (int i = 1; i < 5; i++) {
    result += a[i] - a[i - 1];
}
Console.WriteLine(result);
}}

}
namespace Test278 {
using System;
public class Run {public static void Demo(){
int x = 53;
int result = x / 10 + x % 10;
Console.WriteLine(result);
}}

}
namespace Test279 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 9; i++) {
    if (i % 2 == 0) result += i;
    else result -= i;
}
Console.WriteLine(result);
}}

}
namespace Test280 {
using System;
public class Run {public static void Demo(){
int[] a = { 6, 2, 3, 1, 9 };
int result = a[0] + a[4];
Console.WriteLine(result);
}}

}
namespace Test281 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 5; i++) {
    if (i == 2) continue;
    result += i;
}
Console.WriteLine(result);
}}

}
namespace Test282 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 10; i++) {
    if (i >= 4 && i < 9) result += 1;
}
Console.WriteLine(result);
}}

}
namespace Test283 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 9; i++) {
    if (i % 2 == 0) result += i;
}
Console.WriteLine(result);
}}

}
namespace Test284 {
using System;
public class Run {public static void Demo(){
int x = 62;
int result = x % 10 * 10 + x / 10;
Console.WriteLine(result);
}}

}
namespace Test285 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 12; i++) {
    if (i == 7) break;
    result = i;
}
Console.WriteLine(result);
}}

}
namespace Test286 {
using System;
public class Run {public static void Demo(){
int result = 3;
for (int i = 0; i < 4; i++) {
    result *= 2;
}
Console.WriteLine(result);
}}

}
namespace Test287 {
using System;
public class Run {public static void Demo(){
int result = 0;
for (int i = 1; i < 3; i++) {
    result += i * i;
}
Console.WriteLine(result);
}}

}