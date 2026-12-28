const KOREA_DATA = {
  regions: [
    {
      id: "seoul", name: "서울특별시", type: "특별시",
      population: 9428372, area: 605.21,
      gdp: 422.8, gdpPerCapita: 44800,
      tourists: 14000000, unemployment: 3.1,
      color: "#ef4444", lat: 37.5665, lng: 126.9780,
      description: "대한민국의 수도이자 최대 도시. 정치, 경제, 문화의 중심지.",
      landmarks: ["경복궁", "남산타워", "북촌한옥마을", "동대문디자인플라자"],
      industries: ["금융", "IT", "서비스", "유통"],
      demographics: {
        preschool: 352000,   // 0-6세 미취학
        schoolAge: 882000,   // 7-18세 초·중·고
        youth: 1960000,      // 19-34세 청년
        middleAge: 3580000,  // 35-64세 중장년
        elderly: 1654000     // 65세+ 노년
      },
      schools: {
        elementary: 607, middle: 390, high: 321,
        special: 32, vocational: 45,
        closed: 2,      // 폐교 수
        idle: 8         // 유휴공간 보유 학교
      },
      subRegions: [
        { id: "gangnam", name: "강남구", population: 540305, schools: { elementary: 35, middle: 21, high: 19, closed: 0 }, demographics: { preschool: 20200, schoolAge: 56200, youth: 98400, elderly: 88600 } },
        { id: "songpa", name: "송파구", population: 676410, schools: { elementary: 42, middle: 25, high: 21, closed: 0 }, demographics: { preschool: 25300, schoolAge: 70300, youth: 123000, elderly: 110200 } },
        { id: "gangseo", name: "강서구", population: 584706, schools: { elementary: 39, middle: 23, high: 20, closed: 0 }, demographics: { preschool: 21900, schoolAge: 60800, youth: 106500, elderly: 95500 } },
        { id: "nowon", name: "노원구", population: 509087, schools: { elementary: 36, middle: 22, high: 19, closed: 0 }, demographics: { preschool: 19000, schoolAge: 52900, youth: 92700, elderly: 83100 } },
        { id: "eunpyeong", name: "은평구", population: 479905, schools: { elementary: 33, middle: 20, high: 17, closed: 0 }, demographics: { preschool: 17900, schoolAge: 49900, youth: 87400, elderly: 78400 } },
        { id: "gwanak", name: "관악구", population: 491210, schools: { elementary: 31, middle: 18, high: 15, closed: 0 }, demographics: { preschool: 18400, schoolAge: 51100, youth: 89400, elderly: 80200 } },
        { id: "gangdong", name: "강동구", population: 453784, schools: { elementary: 30, middle: 18, high: 16, closed: 0 }, demographics: { preschool: 16900, schoolAge: 47200, youth: 82600, elderly: 74100 } },
        { id: "seongbuk", name: "성북구", population: 440403, schools: { elementary: 29, middle: 18, high: 15, closed: 0 }, demographics: { preschool: 16500, schoolAge: 45800, youth: 80200, elderly: 71900 } }
      ]
    },
    {
      id: "busan", name: "부산광역시", type: "광역시",
      population: 3350380, area: 770.14,
      gdp: 87.5, gdpPerCapita: 26100,
      tourists: 12000000, unemployment: 3.8,
      color: "#3b82f6", lat: 35.1796, lng: 129.0756,
      description: "대한민국 제2의 도시. 최대 무역항과 해양 관광의 도시.",
      landmarks: ["해운대해수욕장", "광안리해수욕장", "감천문화마을", "자갈치시장"],
      industries: ["해운", "물류", "관광", "수산업"],
      demographics: {
        preschool: 112000, schoolAge: 291000,
        youth: 623000, middleAge: 1268000, elderly: 678000
      },
      schools: {
        elementary: 311, middle: 185, high: 163,
        special: 16, vocational: 28, closed: 12, idle: 22
      },
      subRegions: [
        { id: "haeundae", name: "해운대구", population: 403409, schools: { elementary: 38, middle: 22, high: 19, closed: 0 }, demographics: { preschool: 13500, schoolAge: 35000, youth: 75000, elderly: 81600 } },
        { id: "saha", name: "사하구", population: 313069, schools: { elementary: 29, middle: 17, high: 15, closed: 1 }, demographics: { preschool: 10500, schoolAge: 27200, youth: 58200, elderly: 63400 } },
        { id: "busanjin", name: "부산진구", population: 357076, schools: { elementary: 34, middle: 20, high: 17, closed: 0 }, demographics: { preschool: 11900, schoolAge: 31000, youth: 66400, elderly: 72300 } },
        { id: "nam", name: "남구", population: 270699, schools: { elementary: 25, middle: 15, high: 13, closed: 1 }, demographics: { preschool: 9000, schoolAge: 23500, youth: 50300, elderly: 54800 } },
        { id: "buk_busan", name: "북구", population: 292745, schools: { elementary: 27, middle: 16, high: 14, closed: 0 }, demographics: { preschool: 9800, schoolAge: 25400, youth: 54500, elderly: 59300 } },
        { id: "gangseo_busan", name: "강서구", population: 131817, schools: { elementary: 12, middle: 7, high: 6, closed: 2 }, demographics: { preschool: 4400, schoolAge: 11500, youth: 24500, elderly: 26700 } },
        { id: "geumjeong", name: "금정구", population: 233040, schools: { elementary: 22, middle: 13, high: 11, closed: 1 }, demographics: { preschool: 7800, schoolAge: 20200, youth: 43300, elderly: 47200 } },
        { id: "suyeong", name: "수영구", population: 176022, schools: { elementary: 16, middle: 10, high: 8, closed: 0 }, demographics: { preschool: 5900, schoolAge: 15300, youth: 32700, elderly: 35700 } }
      ]
    },
    {
      id: "incheon", name: "인천광역시", type: "광역시",
      population: 2956027, area: 1063.29,
      gdp: 70.2, gdpPerCapita: 23700,
      tourists: 5500000, unemployment: 3.5,
      color: "#8b5cf6", lat: 37.4563, lng: 126.7052,
      description: "인천국제공항이 위치한 국제 관문 도시. 수도권 서부의 핵심 도시.",
      landmarks: ["인천국제공항", "송도국제도시", "차이나타운", "월미도"],
      industries: ["항공", "물류", "제조업", "바이오"],
      demographics: {
        preschool: 126000, schoolAge: 360000,
        youth: 566000, middleAge: 1144000, elderly: 481000
      },
      schools: {
        elementary: 278, middle: 158, high: 138,
        special: 12, vocational: 22, closed: 5, idle: 11
      },
      subRegions: [
        { id: "namdong", name: "남동구", population: 518680, schools: { elementary: 48, middle: 27, high: 24, closed: 0 }, demographics: { preschool: 22100, schoolAge: 63200, youth: 99300, elderly: 84500 } },
        { id: "bupyeong", name: "부평구", population: 493384, schools: { elementary: 46, middle: 26, high: 23, closed: 0 }, demographics: { preschool: 21000, schoolAge: 60100, youth: 94500, elderly: 80400 } },
        { id: "seo_incheon", name: "서구", population: 591516, schools: { elementary: 55, middle: 31, high: 27, closed: 0 }, demographics: { preschool: 25200, schoolAge: 72000, youth: 113300, elderly: 96300 } },
        { id: "yeonsu", name: "연수구", population: 384813, schools: { elementary: 36, middle: 20, high: 18, closed: 0 }, demographics: { preschool: 16400, schoolAge: 46900, youth: 73700, elderly: 62700 } },
        { id: "michuhol", name: "미추홀구", population: 393929, schools: { elementary: 37, middle: 21, high: 18, closed: 0 }, demographics: { preschool: 16800, schoolAge: 48000, youth: 75500, elderly: 64200 } },
        { id: "gyeyang", name: "계양구", population: 299278, schools: { elementary: 28, middle: 16, high: 14, closed: 0 }, demographics: { preschool: 12700, schoolAge: 36500, youth: 57300, elderly: 48800 } }
      ]
    },
    {
      id: "daegu", name: "대구광역시", type: "광역시",
      population: 2385412, area: 883.54,
      gdp: 53.1, gdpPerCapita: 22300,
      tourists: 3800000, unemployment: 3.6,
      color: "#f59e0b", lat: 35.8714, lng: 128.6014,
      description: "영남 내륙의 중심 도시. 섬유, 패션 산업의 중심지.",
      landmarks: ["팔공산", "서문시장", "이월드", "근대문화골목"],
      industries: ["섬유", "패션", "의료기기", "IT"],
      demographics: {
        preschool: 78000, schoolAge: 262000,
        youth: 430000, middleAge: 893000, elderly: 451000
      },
      schools: {
        elementary: 229, middle: 133, high: 116,
        special: 11, vocational: 21, closed: 8, idle: 18
      },
      subRegions: [
        { id: "dalseo", name: "달서구", population: 570094, schools: { elementary: 54, middle: 32, high: 28, closed: 0 }, demographics: { preschool: 18600, schoolAge: 62600, youth: 102800, elderly: 107900 } },
        { id: "buk_daegu", name: "북구", population: 444718, schools: { elementary: 43, middle: 25, high: 22, closed: 1 }, demographics: { preschool: 14500, schoolAge: 48800, youth: 80200, elderly: 84100 } },
        { id: "suseong", name: "수성구", population: 421208, schools: { elementary: 40, middle: 23, high: 21, closed: 0 }, demographics: { preschool: 13700, schoolAge: 46200, youth: 75900, elderly: 79700 } },
        { id: "dong_daegu", name: "동구", population: 345268, schools: { elementary: 33, middle: 19, high: 17, closed: 2 }, demographics: { preschool: 11300, schoolAge: 37900, youth: 62300, elderly: 65300 } },
        { id: "dalseong", name: "달성군", population: 268038, schools: { elementary: 26, middle: 15, high: 13, closed: 3 }, demographics: { preschool: 8700, schoolAge: 29400, youth: 48300, elderly: 50700 } },
        { id: "nam_daegu", name: "남구", population: 148503, schools: { elementary: 14, middle: 8, high: 7, closed: 1 }, demographics: { preschool: 4800, schoolAge: 16300, youth: 26800, elderly: 28100 } }
      ]
    },
    {
      id: "daejeon", name: "대전광역시", type: "광역시",
      population: 1471040, area: 539.84,
      gdp: 35.8, gdpPerCapita: 24400,
      tourists: 2500000, unemployment: 3.3,
      color: "#10b981", lat: 36.3504, lng: 127.3845,
      description: "대한민국 과학기술의 수도. 대덕특구와 함께 첨단 연구개발 도시.",
      landmarks: ["엑스포과학공원", "대덕연구단지", "계족산황토길", "유성온천"],
      industries: ["과학연구", "IT", "교육", "바이오"],
      demographics: {
        preschool: 55000, schoolAge: 175000,
        youth: 282000, middleAge: 573000, elderly: 235000
      },
      schools: {
        elementary: 151, middle: 88, high: 77,
        special: 7, vocational: 13, closed: 4, idle: 9
      },
      subRegions: [
        { id: "seo_daejeon", name: "서구", population: 488897, schools: { elementary: 51, middle: 29, high: 26, closed: 0 }, demographics: { preschool: 18300, schoolAge: 58200, youth: 93700, elderly: 78200 } },
        { id: "yuseong", name: "유성구", population: 363156, schools: { elementary: 37, middle: 22, high: 19, closed: 0 }, demographics: { preschool: 13600, schoolAge: 43200, youth: 69600, elderly: 58100 } },
        { id: "jung_daejeon", name: "중구", population: 239265, schools: { elementary: 25, middle: 14, high: 13, closed: 1 }, demographics: { preschool: 8900, schoolAge: 28500, youth: 45800, elderly: 38300 } },
        { id: "daedeok", name: "대덕구", population: 177879, schools: { elementary: 19, middle: 11, high: 10, closed: 2 }, demographics: { preschool: 6700, schoolAge: 21200, youth: 34100, elderly: 28500 } },
        { id: "dong_daejeon", name: "동구", population: 219343, schools: { elementary: 23, middle: 13, high: 11, closed: 1 }, demographics: { preschool: 8200, schoolAge: 26100, youth: 42000, elderly: 35100 } }
      ]
    },
    {
      id: "gwangju", name: "광주광역시", type: "광역시",
      population: 1441730, area: 501.25,
      gdp: 32.4, gdpPerCapita: 22500,
      tourists: 2200000, unemployment: 3.7,
      color: "#06b6d4", lat: 35.1595, lng: 126.8526,
      description: "호남의 중심 도시. 민주화 운동의 성지이자 예향의 도시.",
      landmarks: ["국립5.18민주묘지", "무등산", "광주비엔날레", "양림동역사마을"],
      industries: ["자동차", "광산업", "문화예술", "농식품"],
      demographics: {
        preschool: 54000, schoolAge: 172000,
        youth: 277000, middleAge: 561000, elderly: 230000
      },
      schools: {
        elementary: 153, middle: 89, high: 78,
        special: 7, vocational: 14, closed: 5, idle: 12
      },
      subRegions: [
        { id: "buk_gwangju", name: "북구", population: 442633, schools: { elementary: 47, middle: 27, high: 24, closed: 1 }, demographics: { preschool: 16600, schoolAge: 52700, youth: 85000, elderly: 70900 } },
        { id: "gwangsan", name: "광산구", population: 409036, schools: { elementary: 43, middle: 25, high: 22, closed: 0 }, demographics: { preschool: 15300, schoolAge: 48700, youth: 78500, elderly: 65500 } },
        { id: "seo_gwangju", name: "서구", population: 297620, schools: { elementary: 32, middle: 18, high: 16, closed: 1 }, demographics: { preschool: 11100, schoolAge: 35400, youth: 57100, elderly: 47700 } },
        { id: "nam_gwangju", name: "남구", population: 212497, schools: { elementary: 22, middle: 13, high: 11, closed: 2 }, demographics: { preschool: 7900, schoolAge: 25300, youth: 40800, elderly: 34100 } },
        { id: "dong_gwangju", name: "동구", population: 98784, schools: { elementary: 11, middle: 6, high: 5, closed: 1 }, demographics: { preschool: 3700, schoolAge: 11800, youth: 19000, elderly: 15800 } }
      ]
    },
    {
      id: "ulsan", name: "울산광역시", type: "광역시",
      population: 1112052, area: 1061.76,
      gdp: 78.3, gdpPerCapita: 70400,
      tourists: 1800000, unemployment: 2.9,
      color: "#f97316", lat: 35.5384, lng: 129.3114,
      description: "대한민국 최대 산업 도시. 현대자동차, 현대중공업의 본거지.",
      landmarks: ["반구대암각화", "태화강국가정원", "울산대교", "간절곶"],
      industries: ["자동차", "조선", "석유화학", "비철금속"],
      demographics: {
        preschool: 43000, schoolAge: 142000,
        youth: 214000, middleAge: 467000, elderly: 162000
      },
      schools: {
        elementary: 119, middle: 70, high: 60,
        special: 5, vocational: 10, closed: 7, idle: 14
      },
      subRegions: [
        { id: "nam_ulsan", name: "남구", population: 330416, schools: { elementary: 35, middle: 21, high: 18, closed: 1 }, demographics: { preschool: 12800, schoolAge: 42200, youth: 63600, elderly: 48200 } },
        { id: "buk_ulsan", name: "북구", population: 193454, schools: { elementary: 21, middle: 12, high: 10, closed: 2 }, demographics: { preschool: 7500, schoolAge: 24700, youth: 37200, elderly: 28200 } },
        { id: "ulju", name: "울주군", population: 226016, schools: { elementary: 24, middle: 14, high: 12, closed: 2 }, demographics: { preschool: 8700, schoolAge: 28900, youth: 43500, elderly: 33000 } },
        { id: "dong_ulsan", name: "동구", population: 163736, schools: { elementary: 18, middle: 10, high: 9, closed: 1 }, demographics: { preschool: 6300, schoolAge: 20900, youth: 31500, elderly: 23900 } },
        { id: "jung_ulsan", name: "중구", population: 218830, schools: { elementary: 23, middle: 13, high: 11, closed: 1 }, demographics: { preschool: 8500, schoolAge: 27900, youth: 42100, elderly: 31900 } }
      ]
    },
    {
      id: "sejong", name: "세종특별자치시", type: "특별자치시",
      population: 391590, area: 465.23,
      gdp: 12.1, gdpPerCapita: 30900,
      tourists: 1200000, unemployment: 2.7,
      color: "#84cc16", lat: 36.4800, lng: 127.2890,
      description: "대한민국의 행정 중심 도시. 국가균형발전의 거점.",
      landmarks: ["정부세종청사", "세종호수공원", "국립세종도서관", "밀마루전망대"],
      industries: ["공공행정", "교육", "IT", "서비스"],
      demographics: {
        preschool: 22000, schoolAge: 72000,
        youth: 83000, middleAge: 173000, elderly: 41000
      },
      schools: {
        elementary: 43, middle: 24, high: 20,
        special: 2, vocational: 3, closed: 1, idle: 2
      },
      subRegions: [
        { id: "jochiwon", name: "조치원읍", population: 35000, schools: { elementary: 4, middle: 2, high: 2, closed: 0 }, demographics: { preschool: 2000, schoolAge: 6500, youth: 7500, elderly: 5700 } },
        { id: "hansol", name: "한솔동", population: 52000, schools: { elementary: 6, middle: 3, high: 3, closed: 0 }, demographics: { preschool: 3000, schoolAge: 9600, youth: 11100, elderly: 8500 } },
        { id: "dodam", name: "도담동", population: 48000, schools: { elementary: 5, middle: 3, high: 2, closed: 0 }, demographics: { preschool: 2700, schoolAge: 8900, youth: 10200, elderly: 7800 } },
        { id: "areum", name: "아름동", population: 41000, schools: { elementary: 5, middle: 2, high: 2, closed: 0 }, demographics: { preschool: 2300, schoolAge: 7600, youth: 8700, elderly: 6700 } }
      ]
    },
    {
      id: "gyeonggi", name: "경기도", type: "도",
      population: 13427014, area: 10183.0,
      gdp: 423.5, gdpPerCapita: 31500,
      tourists: 18000000, unemployment: 3.2,
      color: "#ec4899", lat: 37.4138, lng: 127.5183,
      description: "대한민국 최대 인구를 보유한 광역자치단체. 수도 서울을 둘러싼 도.",
      landmarks: ["수원화성", "에버랜드", "DMZ평화공원", "화담숲"],
      industries: ["반도체", "IT", "제조업", "서비스"],
      demographics: {
        preschool: 541000, schoolAge: 1712000,
        youth: 2612000, middleAge: 5469000, elderly: 1819000
      },
      schools: {
        elementary: 1354, middle: 742, high: 641,
        special: 55, vocational: 98, closed: 38, idle: 72
      },
      subRegions: [
        { id: "suwon", name: "수원시", population: 1236000, schools: { elementary: 123, middle: 68, high: 59, closed: 0 }, demographics: { preschool: 49800, schoolAge: 157600, youth: 240400, elderly: 167500 } },
        { id: "yongin", name: "용인시", population: 1100000, schools: { elementary: 109, middle: 60, high: 52, closed: 1 }, demographics: { preschool: 44300, schoolAge: 140300, youth: 213900, elderly: 149100 } },
        { id: "goyang", name: "고양시", population: 1073000, schools: { elementary: 107, middle: 59, high: 51, closed: 0 }, demographics: { preschool: 43200, schoolAge: 136800, youth: 208700, elderly: 145400 } },
        { id: "hwaseong", name: "화성시", population: 920000, schools: { elementary: 91, middle: 50, high: 44, closed: 2 }, demographics: { preschool: 37100, schoolAge: 117300, youth: 178900, elderly: 124700 } },
        { id: "seongnam", name: "성남시", population: 922000, schools: { elementary: 91, middle: 51, high: 44, closed: 0 }, demographics: { preschool: 37100, schoolAge: 117600, youth: 179300, elderly: 124900 } },
        { id: "bucheon", name: "부천시", population: 809000, schools: { elementary: 80, middle: 44, high: 38, closed: 0 }, demographics: { preschool: 32600, schoolAge: 103100, youth: 157300, elderly: 109700 } },
        { id: "namyangju", name: "남양주시", population: 740000, schools: { elementary: 73, middle: 41, high: 35, closed: 3 }, demographics: { preschool: 29800, schoolAge: 94400, youth: 143900, elderly: 100300 } },
        { id: "ansan", name: "안산시", population: 640000, schools: { elementary: 63, middle: 35, high: 30, closed: 1 }, demographics: { preschool: 25800, schoolAge: 81600, youth: 124500, elderly: 86800 } }
      ]
    },
    {
      id: "gangwon", name: "강원특별자치도", type: "도",
      population: 1535676, area: 16874.0,
      gdp: 32.1, gdpPerCapita: 20900,
      tourists: 11000000, unemployment: 3.4,
      color: "#14b8a6", lat: 37.8228, lng: 128.1555,
      description: "태백산맥을 중심으로 한 산악·해양 관광의 도시. 동계올림픽 개최지.",
      landmarks: ["설악산", "속초해수욕장", "강릉경포대", "평창올림픽파크"],
      industries: ["관광", "농업", "임업", "에너지"],
      demographics: {
        preschool: 46000, schoolAge: 140000,
        youth: 258000, middleAge: 591000, elderly: 318000
      },
      schools: {
        elementary: 347, middle: 175, high: 142,
        special: 10, vocational: 24, closed: 218, idle: 312
      },
      subRegions: [
        { id: "chuncheon", name: "춘천시", population: 286000, schools: { elementary: 65, middle: 32, high: 26, closed: 8 }, demographics: { preschool: 8600, schoolAge: 26100, youth: 48100, elderly: 59200 } },
        { id: "wonju", name: "원주시", population: 360000, schools: { elementary: 81, middle: 41, high: 33, closed: 5 }, demographics: { preschool: 10800, schoolAge: 32900, youth: 60600, elderly: 74500 } },
        { id: "gangneung", name: "강릉시", population: 212000, schools: { elementary: 48, middle: 24, high: 20, closed: 22 }, demographics: { preschool: 6400, schoolAge: 19400, youth: 35700, elderly: 43900 } },
        { id: "donghae", name: "동해시", population: 87000, schools: { elementary: 20, middle: 10, high: 8, closed: 9 }, demographics: { preschool: 2600, schoolAge: 7900, youth: 14600, elderly: 18000 } },
        { id: "sokcho", name: "속초시", population: 80000, schools: { elementary: 18, middle: 9, high: 8, closed: 3 }, demographics: { preschool: 2400, schoolAge: 7300, youth: 13500, elderly: 16600 } }
      ]
    },
    {
      id: "chungbuk", name: "충청북도", type: "도",
      population: 1600007, area: 7407.0,
      gdp: 46.2, gdpPerCapita: 28900,
      tourists: 3500000, unemployment: 3.1,
      color: "#a855f7", lat: 36.6358, lng: 127.4913,
      description: "내륙에 위치한 충청북도. 청주를 중심으로 반도체, 바이오 산업 발전.",
      landmarks: ["청주고인쇄박물관", "단양팔경", "속리산", "충주호"],
      industries: ["반도체", "바이오", "IT", "농업"],
      demographics: {
        preschool: 52000, schoolAge: 166000,
        youth: 272000, middleAge: 626000, elderly: 297000
      },
      schools: {
        elementary: 268, middle: 140, high: 112,
        special: 8, vocational: 18, closed: 142, idle: 198
      },
      subRegions: [
        { id: "cheongju", name: "청주시", population: 853000, schools: { elementary: 142, middle: 75, high: 60, closed: 4 }, demographics: { preschool: 27700, schoolAge: 88600, youth: 145200, elderly: 158400 } },
        { id: "chungju", name: "충주시", population: 208000, schools: { elementary: 35, middle: 18, high: 15, closed: 28 }, demographics: { preschool: 6800, schoolAge: 21600, youth: 35400, elderly: 38600 } },
        { id: "jecheon", name: "제천시", population: 131000, schools: { elementary: 22, middle: 12, high: 9, closed: 35 }, demographics: { preschool: 4300, schoolAge: 13600, youth: 22300, elderly: 24300 } },
        { id: "eumseong", name: "음성군", population: 100000, schools: { elementary: 17, middle: 9, high: 7, closed: 22 }, demographics: { preschool: 3300, schoolAge: 10400, youth: 17000, elderly: 18600 } }
      ]
    },
    {
      id: "chungnam", name: "충청남도", type: "도",
      population: 2121029, area: 8227.0,
      gdp: 87.4, gdpPerCapita: 41200,
      tourists: 4500000, unemployment: 3.0,
      color: "#0ea5e9", lat: 36.5184, lng: 126.8000,
      description: "서해안에 접한 충청남도. 자동차, 디스플레이 산업의 중심지.",
      landmarks: ["공주공산성", "부여백제문화단지", "태안해안국립공원", "아산온천"],
      industries: ["자동차", "디스플레이", "농업", "석유화학"],
      demographics: {
        preschool: 74000, schoolAge: 233000,
        youth: 371000, middleAge: 851000, elderly: 381000
      },
      schools: {
        elementary: 332, middle: 175, high: 143,
        special: 10, vocational: 23, closed: 128, idle: 187
      },
      subRegions: [
        { id: "cheonan", name: "천안시", population: 675000, schools: { elementary: 106, middle: 56, high: 46, closed: 2 }, demographics: { preschool: 23600, schoolAge: 74200, youth: 118200, elderly: 121700 } },
        { id: "asan", name: "아산시", population: 330000, schools: { elementary: 52, middle: 27, high: 22, closed: 6 }, demographics: { preschool: 11500, schoolAge: 36300, youth: 57800, elderly: 59500 } },
        { id: "seosan", name: "서산시", population: 177000, schools: { elementary: 28, middle: 15, high: 12, closed: 22 }, demographics: { preschool: 6200, schoolAge: 19500, youth: 31000, elderly: 31900 } },
        { id: "dangjin", name: "당진시", population: 167000, schools: { elementary: 26, middle: 14, high: 11, closed: 18 }, demographics: { preschool: 5800, schoolAge: 18400, youth: 29200, elderly: 30100 } },
        { id: "gongju", name: "공주시", population: 102000, schools: { elementary: 16, middle: 9, high: 7, closed: 32 }, demographics: { preschool: 3600, schoolAge: 11200, youth: 17900, elderly: 18400 } }
      ]
    },
    {
      id: "jeonbuk", name: "전북특별자치도", type: "도",
      population: 1767911, area: 8069.0,
      gdp: 35.6, gdpPerCapita: 20100,
      tourists: 5000000, unemployment: 3.8,
      color: "#f43f5e", lat: 35.7175, lng: 127.1530,
      description: "한반도 서남부의 풍요로운 농업지대. K-푸드의 발상지.",
      landmarks: ["전주한옥마을", "변산반도국립공원", "지리산", "내소사"],
      industries: ["농업", "식품", "관광", "탄소산업"],
      demographics: {
        preschool: 52000, schoolAge: 163000,
        youth: 286000, middleAge: 679000, elderly: 380000
      },
      schools: {
        elementary: 368, middle: 190, high: 154,
        special: 11, vocational: 26, closed: 267, idle: 352
      },
      subRegions: [
        { id: "jeonju", name: "전주시", population: 648000, schools: { elementary: 134, middle: 70, high: 57, closed: 1 }, demographics: { preschool: 19000, schoolAge: 59800, youth: 104900, elderly: 139000 } },
        { id: "iksan", name: "익산시", population: 272000, schools: { elementary: 56, middle: 29, high: 24, closed: 28 }, demographics: { preschool: 8000, schoolAge: 25100, youth: 44000, elderly: 58400 } },
        { id: "gunsan", name: "군산시", population: 261000, schools: { elementary: 54, middle: 28, high: 22, closed: 22 }, demographics: { preschool: 7700, schoolAge: 24100, youth: 42200, elderly: 56000 } },
        { id: "jeongeup", name: "정읍시", population: 105000, schools: { elementary: 22, middle: 11, high: 9, closed: 52 }, demographics: { preschool: 3100, schoolAge: 9700, youth: 17000, elderly: 22600 } },
        { id: "namwon", name: "남원시", population: 79000, schools: { elementary: 16, middle: 9, high: 7, closed: 48 }, demographics: { preschool: 2300, schoolAge: 7300, youth: 12800, elderly: 17000 } }
      ]
    },
    {
      id: "jeonnam", name: "전라남도", type: "도",
      population: 1812040, area: 12336.0,
      gdp: 55.3, gdpPerCapita: 30500,
      tourists: 7000000, unemployment: 3.5,
      color: "#22d3ee", lat: 34.8679, lng: 126.9910,
      description: "한반도 최남단의 도. 다도해와 섬이 아름다운 해양관광 명소.",
      landmarks: ["순천만국가정원", "여수엑스포", "목포근대역사관", "보성녹차밭"],
      industries: ["농업", "어업", "에너지", "관광"],
      demographics: {
        preschool: 51000, schoolAge: 153000,
        youth: 280000, middleAge: 689000, elderly: 446000
      },
      schools: {
        elementary: 432, middle: 215, high: 172,
        special: 11, vocational: 28, closed: 385, idle: 498
      },
      subRegions: [
        { id: "yeosu", name: "여수시", population: 271000, schools: { elementary: 56, middle: 28, high: 22, closed: 18 }, demographics: { preschool: 7600, schoolAge: 22900, youth: 41900, elderly: 66700 } },
        { id: "suncheon", name: "순천시", population: 282000, schools: { elementary: 58, middle: 29, high: 23, closed: 12 }, demographics: { preschool: 7900, schoolAge: 23800, youth: 43600, elderly: 69400 } },
        { id: "mokpo", name: "목포시", population: 218000, schools: { elementary: 45, middle: 22, high: 18, closed: 8 }, demographics: { preschool: 6100, schoolAge: 18400, youth: 33700, elderly: 53700 } },
        { id: "gwangyang", name: "광양시", population: 152000, schools: { elementary: 31, middle: 16, high: 13, closed: 15 }, demographics: { preschool: 4300, schoolAge: 12800, youth: 23500, elderly: 37400 } },
        { id: "naju", name: "나주시", population: 118000, schools: { elementary: 24, middle: 12, high: 10, closed: 42 }, demographics: { preschool: 3300, schoolAge: 10000, youth: 18200, elderly: 29100 } }
      ]
    },
    {
      id: "gyeongbuk", name: "경상북도", type: "도",
      population: 2566617, area: 19033.0,
      gdp: 102.5, gdpPerCapita: 39900,
      tourists: 8000000, unemployment: 3.0,
      color: "#fb923c", lat: 36.4919, lng: 128.8889,
      description: "대한민국 최대 면적의 도. 신라 문화유산과 첨단 산업이 공존.",
      landmarks: ["경주역사유적지구", "안동하회마을", "독도", "포항스틸야드"],
      industries: ["철강", "반도체", "전자", "농업"],
      demographics: {
        preschool: 72000, schoolAge: 231000,
        youth: 403000, middleAge: 973000, elderly: 566000
      },
      schools: {
        elementary: 462, middle: 237, high: 191,
        special: 13, vocational: 32, closed: 298, idle: 421
      },
      subRegions: [
        { id: "pohang", name: "포항시", population: 497000, schools: { elementary: 89, middle: 46, high: 37, closed: 8 }, demographics: { preschool: 13900, schoolAge: 44700, youth: 78000, elderly: 109400 } },
        { id: "gyeongju", name: "경주시", population: 249000, schools: { elementary: 45, middle: 23, high: 19, closed: 38 }, demographics: { preschool: 7000, schoolAge: 22400, youth: 39100, elderly: 54800 } },
        { id: "gumi", name: "구미시", population: 407000, schools: { elementary: 73, middle: 37, high: 30, closed: 5 }, demographics: { preschool: 11400, schoolAge: 36600, youth: 63800, elderly: 89600 } },
        { id: "andong", name: "안동시", population: 153000, schools: { elementary: 28, middle: 14, high: 11, closed: 52 }, demographics: { preschool: 4300, schoolAge: 13800, youth: 24000, elderly: 33700 } },
        { id: "gimcheon", name: "김천시", population: 137000, schools: { elementary: 25, middle: 13, high: 10, closed: 42 }, demographics: { preschool: 3800, schoolAge: 12300, youth: 21500, elderly: 30200 } }
      ]
    },
    {
      id: "gyeongnam", name: "경상남도", type: "도",
      population: 3284929, area: 10541.0,
      gdp: 102.8, gdpPerCapita: 31300,
      tourists: 6500000, unemployment: 3.4,
      color: "#4ade80", lat: 35.4606, lng: 128.2132,
      description: "대한민국 최대 제조업 도. 조선, 기계, 항공 산업의 중심지.",
      landmarks: ["통영한려수도", "남해독일마을", "거제도", "창원성산아트홀"],
      industries: ["조선", "기계", "항공", "자동차부품"],
      demographics: {
        preschool: 102000, schoolAge: 356000,
        youth: 571000, middleAge: 1280000, elderly: 576000
      },
      schools: {
        elementary: 500, middle: 259, high: 208,
        special: 15, vocational: 35, closed: 148, idle: 213
      },
      subRegions: [
        { id: "changwon", name: "창원시", population: 1021000, schools: { elementary: 155, middle: 80, high: 65, closed: 3 }, demographics: { preschool: 31700, schoolAge: 110600, youth: 177600, elderly: 179000 } },
        { id: "gimhae", name: "김해시", population: 558000, schools: { elementary: 85, middle: 44, high: 35, closed: 8 }, demographics: { preschool: 17300, schoolAge: 60500, youth: 97100, elderly: 97800 } },
        { id: "jinju", name: "진주시", population: 345000, schools: { elementary: 52, middle: 27, high: 22, closed: 18 }, demographics: { preschool: 10700, schoolAge: 37400, youth: 60000, elderly: 60500 } },
        { id: "yangsan", name: "양산시", population: 351000, schools: { elementary: 53, middle: 28, high: 22, closed: 5 }, demographics: { preschool: 10900, schoolAge: 38000, youth: 61100, elderly: 61600 } },
        { id: "geoje", name: "거제시", population: 237000, schools: { elementary: 36, middle: 19, high: 15, closed: 12 }, demographics: { preschool: 7400, schoolAge: 25700, youth: 41200, elderly: 41600 } }
      ]
    },
    {
      id: "jeju", name: "제주특별자치도", type: "특별자치도",
      population: 675580, area: 1849.0,
      gdp: 20.4, gdpPerCapita: 30200,
      tourists: 15000000, unemployment: 2.8,
      color: "#34d399", lat: 33.4890, lng: 126.4983,
      description: "대한민국 최대 섬이자 유일한 특별자치도. 세계자연유산 보유.",
      landmarks: ["한라산", "성산일출봉", "만장굴", "협재해수욕장"],
      industries: ["관광", "농업", "IT", "청정에너지"],
      demographics: {
        preschool: 27000, schoolAge: 87000,
        youth: 130000, middleAge: 278000, elderly: 104000
      },
      schools: {
        elementary: 113, middle: 43, high: 34,
        special: 3, vocational: 5, closed: 21, idle: 28
      },
      subRegions: [
        { id: "jeju_city", name: "제주시", population: 487000, schools: { elementary: 82, middle: 31, high: 25, closed: 10 }, demographics: { preschool: 19500, schoolAge: 62800, youth: 93800, elderly: 75100 } },
        { id: "seogwipo", name: "서귀포시", population: 188000, schools: { elementary: 31, middle: 12, high: 9, closed: 11 }, demographics: { preschool: 7500, schoolAge: 24200, youth: 36200, elderly: 28900 } }
      ]
    }
  ]
};

const YEAR_TREND = {
  years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023],
  population: {
    seoul: [9904312, 9805506, 9765623, 9765623, 9720846, 9668465, 9509458, 9411084, 9428372],
    busan: [3513777, 3498529, 3470653, 3441453, 3413841, 3391946, 3350380, 3321354, 3350380],
    gyeonggi: [12479061, 12716780, 12873895, 13076153, 13239666, 13427014, 13565450, 13589432, 13427014]
  }
};
