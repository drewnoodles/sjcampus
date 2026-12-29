// Campus data. Building outlines and footpaths © OpenStreetMap contributors (ODbL), simplified.
// Each point is "a,b" where latitude = 37.33 + a/100000 and longitude = -(121.87 + b/100000).
// Building row: name, height in metres, wall style, roof ("tile", "flat" or "dome"), outline.
// Campus heights were checked against the County of Santa Clara lidar building layer (late 2022).
// An outline that starts with @ is already in the game's own metres (x, z). A name that starts with + is another part of that building.
const BUILDINGS = [
["Tower Hall",10,"bentel","tile","529.4,1357.3 540.5,1336.7 536,1333.2 545.1,1314.1 538.6,1309.2 541.9,1302.4 528.9,1292.5 525.6,1299.3 521.8,1296.4 512.5,1316 509.2,1313.5 503.4,1325.7 506.5,1328 504.6,1334.3 515.1,1343"],
["Dwight Bentel Hall",10.4,"bentel","tile","476.9,1291.6 488.4,1300.2 491.8,1293 496.1,1296.3 514.6,1257.5 529.2,1227.8 504.7,1209.3 500.6,1217.8 503,1219.6 496.7,1232.7 494.3,1230.9 490.3,1239.4 506.4,1251.5 503.9,1256.7 495,1249.9 492,1248.9 487.2,1258.8 481.5,1272.8 478.7,1280.6 481.2,1282.5"],
["Central Classroom Building",12.6,"mission","tile","517.2,1168.3 520.4,1170.7 518.6,1174.5 534,1185.9 535.9,1181.9 538.3,1183.7 532.5,1196.2 540.8,1202.7 546.7,1190.2 575.1,1211.3 573.5,1214.6 577.6,1217.7 572.9,1227.7 580,1232.9 594.8,1201.3 525.8,1150"],
["Washington Square Hall",13,"mission","tile","445.2,1435.6 427.1,1422 447.6,1378.8 429.8,1365.5 419,1388.2 415.3,1386.8 408.4,1401.3 411.6,1403.7 398.7,1431.1 432.7,1456.6 436.9,1447.7 445.1,1453.8 451.6,1440.3"],
["Yoshihiro Uchida Hall",12.6,"mission","tile","@-156.6,109.4 -118,109.4 -118,147.4 -127.6,147.4 -127.6,160 -148.8,160 -148.8,148 -156.4,150.4"],
["+Yoshihiro Uchida Hall",9.4,"mission","tile","@-149,82.4 -127.4,82.4 -127.4,109.2 -149,109.2"],
["+Yoshihiro Uchida Hall",9.2,"concrete","flat","@-117.8,113.2 -84.4,113.4 -84.4,118 -79.6,118 -77.6,152.6 -117.8,153"],
["Spartan Complex",12.4,"concrete","flat","@-42.5,110.5 5.5,110.5 5.5,158.6 -42.5,159.6"],
["+Spartan Complex",8.6,"concrete","flat","@-69.6,132.4 -42.6,132.8 -42.6,160 -69.6,161.4"],
["+Spartan Complex",11.2,"concrete","flat","@5.6,115.8 40,115.8 40,158.4 5.6,158.4"],
["+Spartan Complex",10.4,"mission","tile","@47,109.4 65.8,111.4 65.8,160.4 47,161"],
["+Spartan Complex",8.4,"mission","flat","@65.9,125 79.8,125 79.8,160 65.9,160.4"],
["+Spartan Complex",8.8,"mission","tile","@79.9,133 96.6,133 96.6,159.8 79.9,160"],
["+Spartan Complex",5.4,"mission","tile","@66,111.6 98.6,114.2 98,118.6 66,118.6"],
["Dr. Martin Luther King Jr. Library",45,"library","flat","575.8,1559.9 586.7,1536.1 591,1535.7 588.8,1531.6 597.8,1513 564.1,1487.2 558.6,1491.8 553,1481.5 558.9,1476.5 539.6,1441.4 529.2,1464.1 523.3,1469.9 515.2,1455 504.6,1477.5 515.3,1496.7 508.5,1511.5 533,1529.4 547.7,1556.4 558.3,1547.3"],
["Hugh Gillis Hall",10.5,"louver","flat","564.2,1460.3 571.1,1465.5 564.4,1479.5 581.8,1492.6 592.6,1476.8 607.2,1487.8 612.7,1496.6 641,1436.9 636,1433.1 590.7,1404.7"],
["Dudley Moorhead Hall",13.5,"louver","flat","597.8,1385.3 642.7,1421.4 672.4,1359.3 657.4,1353.2 640.2,1389.8 621.8,1376.2 636.9,1343.9 625.6,1330.2"],
["Administration Building",8,"louver","flat","640.6,1304.4 662.2,1312.5 674.2,1287.2 688,1297.5 670.3,1334.8 683.3,1340.2 706.2,1292 662.1,1259"],
["University Technology Services",9.3,"brick","flat","579,1342.9 593.1,1353.6 606.7,1329.5 608,1322.6 594,1312"],
["Clark Hall",23.5,"clark","flat","609.6,1305.8 622.2,1294.1 650,1238 651.7,1232.1 649.7,1221.2 626.1,1203.5 617.3,1207 585.6,1267.3 583.9,1276.6 586.3,1288.2"],
["Charles W. Davidson College of Engineering",21.5,"eng","flat","@161.7,-79.2 269.6,-79.2 269.6,-51 257.6,-55.6 255,-46 242.7,-43 238,-50.6 205,-50.6 197.6,-41 178,-41 178,-50.6 161.7,-53"],
["+Charles W. Davidson College of Engineering",13.5,"eng","flat","@164,-161 271.6,-161.4 270.2,-79.3 223.6,-79.3 223.6,-132.4 189,-132.4 189,-79.3 162.6,-79.3"],
["Industrial Studies Building",10,"brick","flat","698.2,1077.3 713.2,1088.6 730.1,1053 745.5,1064.6 728.6,1100.1 746.1,1113.3 763,1077.7 777.1,1088.3 760.2,1123.8 781.8,1140 810.2,1080.3 799.7,1068.6 733.4,1018.8 725.4,1016.6"],
["Diaz Compean Student Union",13,"union","flat","665.2,1079.6 659.1,1093.8 666.4,1099.5 628.2,1182.6 594.3,1162.6 612.9,1119.3 624.9,1072.8 626.8,1073.4 634,1056.3 625.6,1043.6 668.6,954.1 684.8,963 675.5,998.6 704.4,1026.6 677.9,1082.5 671.7,1084.5"],
["Art Building",13.8,"art","flat","574.5,1006.9 616,1037.9 624.5,1019.8 595.6,998.2 614.8,957.4 643.7,978.9 652.2,961 602.3,923.9 597.3,934.4 605.7,940.6"],
["Music Building",10,"mission","tile","563.6,1060.8 543.6,1045.9 534.9,1064.4 549.3,1075.2 542.7,1089.1 538.8,1086.2 531.4,1101.9 561.1,1124.1 568.5,1108.4 564.7,1105.5 571.3,1091.6 585.6,1102.3 594.4,1083.8"],
["Provident Credit Union Event Center",22,"event","flat","@211,130 224,118.2 306,118.2 309,137 317,137 317,166 306,165.8 224,165.8 211,152"],
["+Provident Credit Union Event Center",5.2,"event","flat","@164,115 223.8,115 223.8,118 210.8,130 210.8,152 223.8,166 223.8,178 164,178 164,171 177,171 177,161 190.2,161 190.2,153 200.4,153 200.4,140.4 190.2,140.4 192,138 197,133 197,128 187,128 185.6,131.6 182,135 177,136.8 164,136.6"],
["+Provident Credit Union Event Center",6,"event","flat","@224,166 306,166 306,178 224,178"],
["+Provident Credit Union Event Center",6,"event","flat","@226,109.6 306,109.6 306,118 226,118"],
["Student Health Center",19.6,"concrete","flat","550.4,913.4 583.4,938.1 593.1,917.5 560.2,892.8"],
["Student Wellness Center",16.8,"swc","flat","508.2,1135.1 494.7,1163.7 471.6,1146.2 448.4,1133 460,1101.9 481.3,1120.2"],
["Spartan Recreation and Aquatic Center",15,"srac","flat","452.6,1044.4 442.8,1037.7 437.9,1045.9 383.3,1006.8 399.9,972.2 415,984 419.9,982.9 427.8,971.9 458.6,913.5 499.4,946.9"],
["Sweeney Hall",19,"sweeney","flat","@67.2,239.8 67.2,205 70,199.4 119.6,200.8 120,206 129,212.4 128.4,239.8 120,239.8 120,217.6 78,217.6 78,239.8"],
["+Sweeney Hall",19,"sweeney","flat","@61.4,240 128.4,240 127.8,258.8 63,258.8"],
["MacQuarrie Hall",23.6,"macq","flat","337.3,1151.8 324.2,1179.4 364.3,1211 379.2,1183.2"],
["Science Building",15.4,"mission","flat","433.1,1455.8 493.1,1503.3 501.3,1483.7 458,1451.2 472.8,1419.3 484.1,1427.8 487.6,1420.4 452.9,1399.9 444.2,1419.3 450.6,1424.2"],
["Interdisciplinary Science Building",46,"isb","flat","271.5,1283 286.7,1249 328.9,1283.4 331.6,1287.7 331.4,1290.3 322.2,1305.1 318,1315.5 315.2,1317.5"],
["Duncan Hall",33.5,"duncan","flat","243.7,1155.4 204.7,1237 222.9,1250.7 244.3,1206 264.2,1220.9 242.8,1265.6 262.1,1280.1 301.2,1198.3 281.8,1183.8 278.7,1190.1 258.8,1175.2 261.8,1169"],
["Faculty Offices",9.8,"mission","flat","440.5,1288.6 450.8,1296.3 480.1,1234.7 468.1,1230.6"],
["Spartan Memorial",4.4,"chapel","tile","409,1330.6 415.8,1337.6 425.6,1345.8 433.4,1333.7 416.6,1318.9"],
["Associated Students House",8.8,"house","tile","739.5,900.4 756.5,912.2 750.5,927.3 733.4,913.3"],
["Boccardo Business Center",18,"bbc","flat","692.5,872.2 698.1,860.4 660.2,831.9 633.4,889.7 651.4,903.2 668.8,866.6 688.2,881.2"],
["Business Tower",41.5,"btower","flat","698.6,876.8 689.7,895.6 707.5,909 722.1,878.2 704.3,864.8 700.9,872 694.8,867.4 692.5,872.2"],
["Central Plant",10.6,"brick","flat","581.8,852.3 616.1,878 643.1,821.1 608.8,796.3"],
["Campus Village 2",37.5,"cv2","flat","499.2,841.4 529.6,863.9 534.8,871 522.6,897.1 510.4,890.4 517.8,874.6 507.3,866.8 501.4,881.1 464,854.3 477.7,825.2 490.1,832.3 482.5,848.4 493.1,856.3"],
["Campus Village A",30.5,"cv","tile","442.4,704.5 423.8,739 422.7,745.1 424.4,750.1 466,779 472.4,767.5 442.6,739.4 453.5,712.6"],
["Campus Village B",47.5,"cv","flat","@411,262 420,253 446.8,250 446.8,268 440,281 441,290 446.8,294 446.8,314 421,311 414,302 410,282"],
["+Campus Village B",30,"cv","tile","@447,201 460,201 465,268 447,268"],
["+Campus Village B",30,"cv","tile","@447,294.4 462.6,294.4 461,362.6 444.4,363.4 447,316"],
["Campus Village C",27,"cv","tile","546.6,842.3 575.4,785.2 559.9,773.6 541.5,812.4 507,788.7 499.3,804.9"],
["Dining Commons",10.8,"eng","flat","375.9,855.7 419.3,888.3 438.9,847 395.5,814.4"],
["Joe West Hall",39,"west","flat","442.3,834.8 456,815.4 446.9,805.5 409.5,780.5 407.5,784.6 410.8,787 406.3,802.4 402.2,805.1 408.4,811.6"],
["Washburn Hall",9.2,"washburn","flat","342.7,929.9 346.1,948.9 358.6,941.9 367.1,985.9 378.2,987.3 370.1,941.8 383.3,938 381.4,927.6 371.7,926.2 363.5,880.8 356.7,882.7 360,925"],
["South Parking Garage",15.8,"garage","flat","307.7,994.4 246.2,1121.6 313.5,1172 374.1,1044.1"],
["West Parking Garage",16,"garage","flat","167.8,1273.2 290.5,1364.8 308.5,1331.8 185.5,1237.3"],
["North Parking Garage",18,"garage","flat","965.4,1149.9 999.1,1078.4 980.7,1058.4 921.8,1014.5 899.3,997.8 859.3,1070.8 902.1,1100.6 905.3,1113.3 911.9,1118.4 919.9,1117.2 924.3,1117.1"],
["+Music Building",9.4,"concrete","flat","@256.5,78 255.4,97.6 229.6,97.6 228.7,69.2 232.9,69.1 233.6,43.7 256.6,43.1"],
["+Music Building",13.4,"brick","flat","@204,87 222,87 222,109 204,109"],
["+Hugh Gillis Hall",19.6,"louver","flat","@-73,-140 -49,-140 -49,-113 -73,-113"],
["Aquatic Center pool house",5.4,"concrete","flat","@277.8,196.8 310.2,196.8 310.2,201.6 308.8,211 278,211"],
["+Aquatic Center pool house",4.7,"concrete","flat","@272,271.8 310.2,271.6 310.4,279.3 272.2,279.6"],
["Campus service building",4.5,"concrete","flat","@380.4,-17 398.6,-16.6 398.8,.6 380.2,.4"],
["+Campus service building",4.1,"concrete","flat","@404,-39.6 421.4,-41.4 420.8,-23.2 403.2,-21"],
["San José City Hall",87,"curtain","flat","820.3,1584.1 834.8,1563.2 841.3,1552.3 826.7,1541.5 835.9,1524.6 789.7,1490.3 767,1519.1 784.1,1537.9 805,1569"],
["City Hall Rotunda",20,"curtain","dome","768.3,1614.8 777.7,1612 784.3,1603.5 784.3,1590.5 777.7,1582 768.3,1579 758.9,1582 752.3,1590.5 752.3,1603.5 758.9,1612"],
["Colonnade",22,"dorm","flat","464.6,1639.4 500.1,1564.3 468,1536.5 429.6,1617.6"],
["Paseo Plaza",20,"dorm","tile","353.3,1559.9 371.1,1478.7 330.5,1418.5 267.7,1496.4"],
["4th & San Fernando Garage",27,"garage","flat","644.4,1638.8 688.6,1589.3 658.7,1567.6 619.4,1616.5"]
];
const PATHS = `435.1,1350.6 524.2,1419.7 557,1444.1 597.2,1358.5 661.3,1220.3
512.2,1269.9 576,1317.2 564.8,1343.5
522.6,1278 495.4,1336 532.8,1363.9 549.3,1325.8
405.4,766.5 538.5,865.9 602.6,914.4
387.2,1439 417,1373 435.1,1350.6 455.2,1306.6 502.6,1202.9 523.5,1140.8
625.8,1193.9 728.3,982.5
455.2,1306.6 421.1,1310.5 402.3,1312.8 396.3,1326.9 417.2,1350.3 430.6,1357.7
454.4,1090.4 400.2,1159.8
438.5,1078.8 415.1,1170.8
346.7,1273.2 404.6,1193.8
582.7,1388.6 648.3,1436.7
600.5,1197.7 579.5,1244 576.8,1265.1 549.3,1325.8 557,1444.1
487.7,1183.3 510,1135.5 463.5,1099.8
574.3,1147.6 671.3,939
617.8,1315.3 660,1345.9 686.2,1357.4
611.3,1516 562.5,1479.8 552,1454.4 557,1444.1
616.2,1318.6 566.8,1287.4
594.2,1364.9 549.7,1332.5
660.6,960.8 602.6,914.4
384.1,1035.6 313.9,1188.6
805.7,1062.1 719.9,1000.9
814.8,1048.9 766.9,1033.8 728.3,982.5
499.1,1482 524.2,1419.7
730.7,1266.6 667.3,1225.2
370.4,1217.8 318.2,1179.3
393.3,1169.9 340.4,1131.1
534.7,863 504,823.9 468.1,795.2
453.3,854.4 530.2,913.4
561.8,857.9 602.8,771.6
620.3,1047.1 565.4,1006.8
502.6,1202.9 533.3,1226.2 555.7,1226.1 579.5,1244
609.9,1187.2 467.9,1084.2
345,1271.9 292.9,1233.8
508.8,1113.8 542.3,1039.1 562.9,1011.8
421.1,1310.5 467.5,1218.9
589.4,1172.4 616.4,1107.9 627.2,1058.6`.split("\n");


// What the ground is made of, painted in this order. Metres, x then z.
// c concrete, p warm pavers, b dark brick, a asphalt, m planting bed, g lawn.
// "c 4 ..." is a walk 4 m wide, "c # ..." a filled shape, "c o x,z r" a disc.
// Traced from USGS aerial photos, OpenStreetMap and the campus map, then checked against each other.
const SURFACES = `a # 136,-167 153.5,-167 153.5,-87 62,-87 62,-99.5 136,-99.5
a # 17,-139 58,-139 58,-116 17,-116
a # 272,-167 286.5,-167 286.5,-44 272,-44
a # 286,-133 323,-133 323,-116 286,-116
a # 286,-92 323,-92 323,-72 286,-72
a # 189,-132 224,-132 224,-79 189,-79
a # 380,-165 462,-165 462,-44 400,-44 380,-54
a # 306,100 328,100 328,164 318,164 318,126 306,116
a # 376,105 460,105 460,114.5 391,114.5 391,161 376,161
a # 143,290 161,290 161,368 143,368
a # 253,287 320,287 320,297 270.5,297 270.5,368 253,368
a # 128,270 139,270 139,362 128,362
c # -173.5,-171 471,-171 471,-163 -173.5,-163
c # -173.5,-171 -163,-171 -163,368 -173.5,368
c # 461.5,-171 471.5,-171 471.5,368 461.5,368
c # -173.5,361.5 471.5,361.5 471.5,368 -173.5,368
c # -156,-162 -98,-162 -98,-104 -84,-86 -72,-84 -72,-42 -126,-42 -126,-52 -156,-60
c # -98,-162 -80,-162 -80,-150 -90,-134 -98,-132
c 4 -96.5,-168 -96.5,-105 -83,-84
c 4.6 -84,-82.5 62,-82.5
c 4.2 -70,-84 -70,76
c # -78,-15 -57,-15 -57,12 -78,12
c 2.2 -70,-83 -58,-74.5 -36,-57 -1,-28
c 2.2 -70,-57 -36,-57
c 3.6 10.5,-84 10,-24
c # 1,-34 13,-34 13,-20 -4,-20
c 5 -27,-22.3 76,-22
c 2.8 -25.5,-24 -25.5,24
c 3.2 -26,23.4 36,23.4
c 3.4 35.8,-24 35.8,40
b # -58,-2.6 -26,-2.6 -26,4.6 -58,4.6
c 5 -96,13.5 -70,13.5
c 2.6 -100,42 -70,42
c 2.4 -98,16 -98,42
c 2.6 -7,23 -7,76
c 3.6 -15.8,-168 -15.8,-83
c 2.6 -15,-108 -8,-95 -8,-83
c 2.4 -28.5,-98 -28.5,-83
c 2.6 16,-96 16,-83
c 3 56.8,-84 55.6,-50 53.6,-22
c 2.6 10,-46.5 35,-46.5
c 2.8 34.8,-46 34.8,-24
p # 20.4,-54 34.8,-54 34.8,-34 29,-35 24,-39.5 21,-46
m # 13.5,-44.5 20,-44.5 23,-38 28,-33.6 33,-32.4 33,-26 13.5,-26
c 4 66,-168 60.4,-140 60,-84
c # 57,-168 69,-168 67,-146 60,-132 57,-132
c 2.4 60,-124 88,-124
c 2.4 61,-102.5 82,-102.5
c 3.6 133.6,-168 133.6,-98
c 5 156.4,-168 156.4,-87
c # 146,-90 163.5,-90 163.5,-18.4 139,-18.4 139,-13 98,-13 98,1.4 90,1.4 88,-6 85,-4 80,-5 77.5,-10 79.4,-14.4 66,-20.6 57,-20.8 58.8,-31.6 105,-31.6 146,-36
c o 82,-9.5 6
p # 98,-32 146,-34 146,-24 98,-24
m # 107,-23.4 136.5,-23.4 136.5,-18.6 107,-18.6
m # 91.5,-26 99,-26 99,-19.4 91.5,-19.4
m # 143.5,-38 151,-38 151,-29 143.5,-29
m # 60,-31 72,-31 72,-25 60,-25
g # 155.5,-49.5 168.5,-49.5 168.5,-41.2 155.5,-41.2
g # 161,-33 165,-33 162.8,-7 161,-7
m # 96,-11 100.6,-11 100.6,0 96,0
c 3.2 92,0 92.4,10 93,18 90,28 84,35.4 80.4,40 80,80
c 2.4 86,33 101,42
c # 91.6,51.5 108,51.5 108,58.5 91.6,58.5
c 2.4 98,58 98,64 111,75
c 6 -165,79 -126,79 -99,81 -70,76.4
c 6.4 -71,75.6 78,77.6 98,82.6 141,84.4
c 4.6 100,96 143,96
m # 104,87.4 139,88 139,93 104,92.8
c 3 79,80 87.4,97
c 3 99.6,84 90.6,97
c 4.4 70,97.6 108,97.6
c o 88.6,104 6.6
c 2.8 44,104 60,93.4 72,97
c 3 101,97 101,170
c # -20,99.4 46,99.4 46,109.6 -20,109.6
m # -20,98.4 41,98.4 41,100.6 -20,100.6
g # 24,102 40,102 40,107 24,107
c 4 -26,77 -48,104 -62,124
c 3 -48,104.5 -20,103.5
c 5 -79.6,78 -80.4,94 -78,111 -71,123 -60,124
c # -81,108 -76,108 -70,120 -60,121 -60,131 -71,131 -71,166 -77,166 -79,118 -81,118
c 6.4 -119.6,80 -119.6,108
c 3 -112,84 -110,92
c 2.6 -110,92.4 -96,92.4 -86,98 -81,107
c 2.2 -92,108.6 -86,98.6
c # -109.4,93 -97,93 -97,111 -109.4,111
g # -106,97.4 -102.6,97.4 -102.6,103 -106,103
c 7.4 -165,169.4 136,169.6
c 4.4 -66,195 78,195
c 4.4 120,192 142,197
c 3 -18.4,170 -18.4,195
c 3 32,170 32,195
c 3 54.4,170 54.4,195
c 3 100.6,170 100.6,183
c 2.4 -50,175 -18.4,183 4,188
c 2.4 -61,191.4 -18.4,182.4 27,173
c 2.4 57,172 100.6,183 131,191.4
c 2.4 135,173 100.6,183 56,192.6
c 2.4 -118,181 -81,173.6
c 5 -62.6,170 -62.6,263
c # -125,196 -64,196 -64,267 -125,267
g # -80,181 -66,177 -66,191 -80,191
c 4 -128.6,200 -128.6,362
c 4.6 -64,263 142,265
c 4 -7,195 -7,263
c # 26,196 67,196 62,263 26,263
m # 31,197 40,197 40,206 31,206
m # 32,215 40,215 40,236 32,236
m # 46.5,206 58,206 58,216 46.5,216
m # 46.5,219.6 56,219.6 56,231 46.5,231
g # 52,234 63,234 60.6,247 52,247
m # 46,236 50.6,236 50.6,244 46,244
m # 46,252 53,252 53,260 46,260
c 4 -22,265 -22,364
p # 135.6,195.8 134.6,160.7 144.1,160.9 144.7,87.7 139.1,87.6 139.4,36 139.8,-18.6 162.8,-18.3 162.9,33.4 162.5,109 165.1,109 165.7,128 165.2,161.4 166,170.8 165.3,181.2 172.2,188.3 171.6,207.5 166.6,204.6 157.6,208.7 157.8,254.3 161.8,257 140.7,257 140.7,251.4 148.8,250.5 148.7,240.6 140.9,238.9 140.9,233.7 148.7,232.5 148.7,219.5 142.3,218.2 142.3,213.7 148.6,212.9 148.6,201.6
c 3.6 137,160 137,122
c 3.6 137.6,192 137.6,264
g # 129,214 135.8,214 135.8,258 129,258
m # 140,122 147.4,122 147.4,158.6 140,158.6
c 3.4 162.6,256 163,368
c # 161.4,28 185,28 185,42.4 161.4,42.4
p o 180.4,32.6 7
c 6.4 182,33.4 372,33.6
p # 183,17.4 203,10.4 216,12 248,20 262,19 266,28 272,31 272,33 190,30.6 183,30.6
p # 196,9.8 207,10.2 207,31 196,31
m # 201,23.4 206.6,23.4 206.6,28 201,28
m # 211.6,23.4 216.6,23.4 216.6,28 211.6,28
m # 221.6,23.4 226.6,23.4 226.6,28 221.6,28
m # 233,21.6 240.6,22.6 240.6,28 233,28
c 5 156,-38.6 374,-38.4
g # 202,-49.4 232,-49.4 232,-41.6 202,-41.6
c # 162.6,69 174,69 174,81 162.6,81
c 2.4 198.4,36 198.4,57
c 2 223.6,40 224,58 228,66
c 4 260.6,34 260.6,106
c 3 256,81 262,81
c 4 150,111.6 228,112.6 258,106.4
p # 288.6,35 331,35.6 331,81 288.6,81
g # 302,46 309,46 314,58 312,62 305,60 301,55
g # 290.4,60 295,58 305,69 290.4,69
m # 319,42.6 326,42.6 326,60 319,60
m # 268,36 270,36 270,97 266,97 266,40
p # 163,115 198,115 198,139 192,139 192,161 180,161 180,170 163,170
g # 172,149 192,147 192,158 170,158
c # 165.8,178.3 165.3,181.2 169.2,184.7 256,184.7 264,193 287,193 292.3,185.4 303.7,183.9 311,193 322,193.4 324.7,187 344.7,187 349.5,193.4 380,197.6 380,173.4 354.6,173.4 354.6,177.8 306,178
m # 173,184.8 253,184.8 253,189 173,189
g # 288,186 303,186 308,192 286,192
c # 161.4,279.3 161.7,285.7 355,284.5 355.3,278.3 197,279.2
c # 197,256 215,252.4 278,250 278,211 312,211 312,279 197,279
g # 201,257 208.4,257 208.4,271 201,271
g # 267,255 272,254 278,262 270,262
c 4 316.4,182 316.4,284
g # 319,276.6 334,276.6 334,272 319,272
c # 328,-43 376,-43 376,30 352,30 345,4 329,2
g # 351,-66 357,-66 361,-42 351,-42
m # 329,-34 344,-34 344,-24 329,-24
c 3 357.6,-164 357.6,-38
c 7 366.6,-166 366.6,-60 371,-38
c 8.4 372,-44 372,178
c 8 375,192 375,366
c 3 350.4,35 350.4,180
c 3 350,80.4 376,80.4
c 7 344,110.6 376,110.6
c 2.6 352,134.6 376,134.6
c 2.4 354,136 361,154 371,173
c 6.4 372,33 404,33.6
c 4 390,33 390,46
c # 378,45 421,45 421,58 378,58
g # 404.6,54 416,54 416,57.6 404.6,57.6
c 3.4 376,79 392,79
c 4 399,2.6 462,2.6
c 3 399,-22 399,4
c 2.6 426,-12 426,4
c # 425,-42 452,-42 452,-10 425,-10
c # 419,97 459,97 459,105 419,105
c 5 374,174.4 466,174.4
c 2.4 356.6,200 368.4,247 370,294
c 2.2 355.6,243 371,232
c 2.2 356,254 371,265
p # 379,262 401,262 401,274 432,322 440,312 446,314 441,345 432,345 379,296
g # 386,272 392,272 392,278 386,278
g # 386,283 392,283 392,289 386,289
c 2.4 375,296 366,322 361,362
c 2.2 375,332 364.6,352
c 2.2 432,326 418,346
c 3 249.4,300 249.4,366
c 2.2 222,322 250,309
a 4 161,320.6 184,321.4 196,334
c # 199,343 212,349 222,361 200,362
c # 139,256 162.6,256 162.6,291.5 139,291.5
a o 151.6,281.5 9.4
a # 146,288 158,288 160.8,291.6 143,291.6
c o 151.6,281.5 4.7
m o 151.6,281.5 3.5
a # 143,361 161,361 161,368.4 143,368.4
p # 342,-42 364,-42 364,-40.6 342,-40.6
p # 346,-28 364,-28 364,-26.6 346,-26.6
p # 357,-10.6 364,-10.6 364,-9.2 357,-9.2
p # 357,6 364,6 364,7.4 357,7.4
p # 362.6,-42 364,-42 364,28 362.6,28
c # 264,296 272,296 272,338 264,338
c 3 372,-120 372,-60
c # 161.8,-4 186,-4 186,14 161.8,14
p # 184,4 268,14 268,29 184,29
c o 179.4,32.6 7.8
c # 161,27.6 173,27.6 173,38 161,38
c # 381.8,46 430,46 430,71.2 393.2,71.2 393.2,91 381.8,91
c # 386.6,30 395.4,30 395.4,47 386.6,47
c # 372,77 394,77 394,81 372,81
g # 404.6,54.4 416,54.4 416,57.4 404.6,57.4
c # 261,291 272,291 272,352 265,352 265,334 261,334
c # 176,139 190.4,139 190.4,154 176,154
g # 172,146.6 184.6,148.6 184.6,152 170,152
c # 174.6,152 184.6,152 184.6,161 176.4,161`.split("\n");
// flat roof solar arrays seen in the aerial photos: x0, z0, x1, z1
const SOLAR = `178,-17 208,-4;211,-24 234,-4;78,-69 92,-61;102,-69 112,-60;125,-70 142,-62;78,-54 92,-46;102,-54 120,-46;126,-54 142,-46;-36,113 -20,125;-14,113 2,125;-36,130 -20,143;-14,130 2,143;-41,151 3,157;8,122 38,132;12,141 39,157;-67,135 -55,140;-67,148 -55,158;105,112 111,134;104,138 110,157;72,203 117,213;81,243 120,256;178,199 198,227;201,199 221,227;224,199 245,227;248,199 270,227;163,232 181,245;163,248 181,259;163,263 181,275;272,60 283,72;290,84 332,92;397,73 411,91;416,73 430,91;434,50 447,62;186,68 201,76;186,79 201,85;206,90 220,107;-112,120 -84,127;-112,138 -83,145`.split(";").map(r=>r.split(/[ ,]/).map(Number));
const LAP = "282.7,213.8 305.3,214.3 305.2,264 282.3,264.4", LEISURE = "211.1,271 233.2,271.6 233.4,258 235.1,257.6 238.2,265.8 241.6,266.4 247,265 248.9,265.6 251.2,270 253,270.8 261,270.8 262.9,269.7 263.5,268 261.9,264.3 259.6,261.3 257,261 251.9,262.6 249.1,260.9 246.2,254.9 242.9,254.2 233.7,254.2 210.7,258.4";
// Ground elevation above sea level, fitted to lidar base heights of 75 buildings: 1, x, z, xx, xz, zz with x and z in units of 300 m
const RISE = [25.122,.295,.991,.397,-.327,.322];

// History notes. "at" is where the note appears. "src" lists where the facts were checked.
const NOTES = [
{name:"Tower Hall",when:"1910",at:"491.6,1315.8",text:"Built to replace a campus building damaged in the 1906 earthquake, this is the oldest building at San José State. Most of the halls once joined to it came down in 1964. Morris Dailey Auditorium, inside, seats 781.",src:[["SJSU Events","https://events.sjsu.edu/th"],["Campus Buildings Records, SJSU Special Collections","https://oac.cdlib.org/findaid/ark:/13030/kt396nf22c/entire_text/"],["Wikipedia","https://en.wikipedia.org/wiki/Tower_Hall_(San_Jose_State_University)"]]},
{name:"Victory Salute",when:"2005",at:"543.5,1262",text:"On October 16, 1968, San José State sprinters Tommie Smith and John Carlos raised their fists on the Olympic podium in Mexico City. Artist Rigo 23’s 22-foot sculpture honors them. The second-place spot is left empty, so anyone can stand there. (The bronze here is our own abstract piece at the same height and spot, not his sculpture.)",src:[["SJSU Public Art Tour","https://sjsu.edu/ha-public-art-tour/public-art/black-power.php"],["Wikipedia","https://en.wikipedia.org/wiki/Victory_Salute_(statue)"]]},
{name:"Dr. Martin Luther King Jr. Library",when:"2003",at:"535,1432",text:"The city and the university built this library together and share it. It opened in August 2003 at a cost of $177 million, with 475,000 square feet over eight floors. The old Wahlquist library buildings were torn down to make room.",src:[["SJSU Library History","https://library.sjsu.edu/library-history"],["Wikipedia","https://en.wikipedia.org/wiki/San_Jose_State_University"]]},
{name:"Yoshihiro Uchida Hall",when:"1942",at:"402,1328",text:"In May 1942 this gym was a registration center for 2,487 people of Japanese descent, who were then forced into incarceration camps. In 1997 it was renamed for alumnus and judo coach Yosh Uchida, who served in the war while his own family was held.",src:[["Washington Square magazine","https://blogs.sjsu.edu/wsq/?p=4972"],["SJSU Newsroom","https://blogs.sjsu.edu/newsroom/?p=28058"]]},
{name:"Spartan Memorial",when:"1952",at:"437,1352",text:"A chapel for the roughly two hundred San José State service members killed in World War II, paid for by alumni, students, faculty and friends. It is now home to the Native American Indigenous Student Success Center.",src:[["WWI and WWII Collection, SJSU Special Collections","https://oac.cdlib.org/findaid/ark:/13030/kt3v19r9tn/dsc/"],["SJSU Events","https://events.sjsu.edu/spm_naissc"]]},
{name:"Science Building and Washington Square Hall",when:"1957",at:"418,1366",text:"The Science Building opened in 1957. Washington Square Hall, joined to it, was itself once called the New Science Building.",src:[["SJSU Self-Guided Tour","https://www2.sjsu.edu/soar/docs/Printable%20SJSU%20Self%20Guided%20Campus%20Tour%202023.pdf"],["SJSU Newsroom","https://blogs.sjsu.edu/newsroom/?p=35090"]]},
{name:"Dwight Bentel Hall",when:"Journalism",at:"478,1262",text:"The home of San José State journalism and mass communications, named for Dwight Bentel, a former professor here.",src:[["SJSU Self-Guided Tour","https://www2.sjsu.edu/soar/docs/Printable%20SJSU%20Self%20Guided%20Campus%20Tour%202023.pdf"]]},
{name:"Arch of Dignity, Equality, and Justice",when:"2008",at:"577.5,1142",text:"Judy Baca’s arch carries mosaics of farmworkers, Dolores Huerta and Gandhi, and one of César Chávez with Robert Kennedy. After abuse allegations against Chávez were published in March 2026, the university began deciding the arch’s future, and in December it was still asking the campus for feedback. (The gateway here is a plain stand-in at the real size and spot, not Baca’s design.)",src:[["SJSU Public Art Tour","https://gcp-web.sjsu.edu/ha-public-art-tour/public-art/arch-dignity.php"],["SpartanMessenger, December 15, 2026","https://www.sjsu.edu/spartanmessenger/current/index.php"],["SJSU president’s statement, March 2026","https://blogs.sjsu.edu/newsroom/2026/cesar-chavez-statement/"],["Wikipedia","https://en.wikipedia.org/wiki/Arch_of_Dignity,_Equality,_and_Justice"]]},
{name:"Filipino American History Mural",when:"2026",at:"613.42,1071.48",text:"Painted by alumna Francesca “ChiChai” Mateo on all four sides of the base of the Student Union’s tall tower, between the patio and the old Subway, and unveiled on October 30, 2026 before more than 300 people. It followed years of student and alumni advocacy, and honors Filipino migration, farmworkers and local leaders. (The four scenes here are our own paintings on those themes, not hers.)",src:[["SJSU Newsroom","https://blogs.sjsu.edu/newsroom/2026/fahm-mural-unveiling-2/"],["San José Spotlight","https://sanjosespotlight.com/san-jose-state-unveils-mural-honoring-filipino-american-history/"],["KQED on the Delano strike","https://kqed.org/news/10666155/50-years-later-the-forgotten-origins-of-the-historic-delano-grape-strike"],["San José Public Library on Pinoytown","https://www.sjpl.org/blogs/post/looking-back-filipino-american-history-month/"]]},
{name:"Student Wellness Center",when:"2015",at:"496.18,1118.66",text:"Medical care and counseling share this three-story, 53,000-square-foot building at Seventh Street and Paseo de San Carlos. Work began in June 2013 and it opened to students in fall 2015, paid for by student health fees.",src:[["Blach Construction, 2015","https://www.blach.com/?p=797"],["Spartan Daily, September 2014","https://lakecentral.workzonecam.com/press/pdf/WZC_SpartanDaily_092914.pdf"]]},
{name:"Never Again Is Now! Mural Site",when:"Coming",at:"402.21,1414.72",text:"This wall is set aside for a mural honoring Japanese American history and facing the university’s part in the forced removal of 1942. It will be about 74 feet wide and 16 to 28 feet tall. Artists’ proposals are due January 12, 2027, so for now it is blank.",src:[["Call for Artists","https://jahistorysjsu.squarespace.com/call-for-artists"]]},
{name:"ArtBox",when:"2024",at:"317.76,959.12",text:"A utility cabinet at Seventh and San Salvador, painted by alumnus Eric Vasquez and unveiled on May 18, 2024. (The panels here are our own pattern, not his painting.)",src:[["SJSU Events","https://events.sjsu.edu/event/sjsu_artbox_mural_unveiling_celebration"]]},
{name:"Housing Quad",when:"2005",at:"485.12,788.01",text:"The first phase of Campus Village opened around this quad in 2005, and Campus Village 2 followed next door with brick accents that nod to the old three-story dorms. The university plans to replace Washburn Hall, the Dining Commons and Joe West Hall in phases. (The tents are imagined.)",src:[["SJSU Newsroom","https://blogs.sjsu.edu/newsroom/?p=27305"],["Campus Village 3, SJSU","https://sjsu.edu/fdo/our-projects/CV3/cv3-overview.php"]]},
{name:"Diaz Compean Student Union",when:"1969",at:"624,1196",text:"Students voted in November 1963 to charge themselves a fee to build a student union. It opened in fall 1969 and cost more than $5 million. The expanded building you see now was finished in 2016.",src:[["Student Union history","https://sjsu.edu/studentunion/about-us/history.php"]]},
{name:"Event Center",when:"1989",at:"497,1098",text:"Students taxed themselves again in the 1980s to pay for this $36 million arena, which opened in May 1989. The basketball teams play here.",src:[["SJSU Athletics","https://sjsuspartans.com/news/2018/08/03/san-jose-state-facilities"],["Student Union history","https://sjsu.edu/studentunion/about-us/history.php"]]},
{name:"Interdisciplinary Science Building",when:"2019",at:"338,1294",text:"Ground was broken in April 2019 on eight floors of labs, the university’s first new academic building in about 30 years. A historic house had to be moved across campus to clear the site.",src:[["SJSU Newsroom","https://blogs.sjsu.edu/newsroom/?p=35050"],["Washington Square magazine","https://blogs.sjsu.edu/wsq/2019/05/06/one-washington-square-moving-the-a-s-house-and-making-history/"]]},
{name:"Scheller House",when:"1904",at:"741,932",text:"Now the Associated Students House, it dates from 1904 and survived a 1994 court fight over its demolition. On January 12, 2019, all 400,000 pounds of it rolled across campus to this corner, with inches to spare.",src:[["Preservation Action Council of San José","https://www.preservation.org/schellerhouse"],["Washington Square magazine","https://blogs.sjsu.edu/wsq/2019/05/06/one-washington-square-moving-the-a-s-house-and-making-history/"]]},
{name:"The paseos",when:"1994–96",at:"460,1090",text:"Seventh, Ninth and San Carlos streets once carried cars straight through campus. Between 1994 and 1996 the university turned them into the walking paseos you are riding on.",src:[["Wikipedia","https://en.wikipedia.org/wiki/Paseo_de_C%C3%A9sar_Ch%C3%A1vez"]]}
];

// Pictures of the real artworks, shown with the artists' permission. Put the files in the art folder and name them here,
// for example filipino1:"art/filipino-1.jpg". Sizes are in art/README.md. An empty slot shows the game's own stand-in.
const ART = {
 filipino1:"", filipino2:"", filipino3:"", filipino4:"", // the Student Union tower base: south, east, north, west sides
 arch1:"", arch2:"", arch3:"", arch4:"", // the arch's tall panels: 1 and 2 on the west face, 3 and 4 on the east
 artbox:"", // the cabinet at Seventh and San Salvador
 statue:"" // Victory Salute: a PNG with the background cut out, shown 6.7 m tall
};
