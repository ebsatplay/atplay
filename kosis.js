// ─── KOSIS API 연동 모듈 ──────────────────────────────────────────────────────
// API Key (base64 encoded)
const KOSIS_API_KEY = 'ZDVmN2FjNDc3MWNkODU3YzcxNTMxZjc1ZDI2NDkwNTc%3D';

// 시도 코드 → region id 매핑 (KOSIS 행정구역코드)
const SIDO_CODE_MAP = {
  '11': 'seoul',  '21': 'busan',   '22': 'daegu',
  '23': 'incheon','24': 'gwangju', '25': 'daejeon',
  '26': 'ulsan',  '29': 'sejong',  '31': 'gyeonggi',
  '32': 'gangwon','33': 'chungbuk','34': 'chungnam',
  '35': 'jeonbuk','36': 'jeonnam', '37': 'gyeongbuk',
  '38': 'gyeongnam','39':'jeju'
};

// 시도 코드 리스트 ('+' 구분)
const SIDO_CODES = Object.keys(SIDO_CODE_MAP).join('+');

// 시도 코드 → region id (이름 포함 매핑)
const NAME_TO_REGION = {
  '서울특별시': 'seoul', '부산광역시': 'busan', '대구광역시': 'daegu',
  '인천광역시': 'incheon', '광주광역시': 'gwangju', '대전광역시': 'daejeon',
  '울산광역시': 'ulsan', '세종특별자치시': 'sejong', '경기도': 'gyeonggi',
  '강원특별자치도': 'gangwon', '충청북도': 'chungbuk', '충청남도': 'chungnam',
  '전북특별자치도': 'jeonbuk', '전라남도': 'jeonnam',
  '경상북도': 'gyeongbuk', '경상남도': 'gyeongnam', '제주특별자치도': 'jeju'
};

// 로딩 상태 관리
const KOSIS_STATUS = {
  population: false,
  grdp: false,
  employment: false,
  demographics: false
};

// ─── JSONP 헬퍼 ───────────────────────────────────────────────────────────────
let _jsonpCounter = 0;

function jsonpFetch(url, timeout = 8000) {
  return new Promise((resolve, reject) => {
    const cbName = `_kosisCallback_${++_jsonpCounter}`;
    const script = document.createElement('script');
    let done = false;

    const timer = setTimeout(() => {
      if (!done) {
        done = true;
        cleanup();
        reject(new Error('KOSIS API timeout'));
      }
    }, timeout);

    window[cbName] = (data) => {
      if (!done) {
        done = true;
        cleanup();
        if (data && data.err) {
          reject(new Error(`KOSIS API err ${data.err}: ${data.errMsg}`));
        } else {
          resolve(data);
        }
      }
    };

    function cleanup() {
      clearTimeout(timer);
      if (script.parentNode) script.parentNode.removeChild(script);
      delete window[cbName];
    }

    script.onerror = () => {
      if (!done) {
        done = true;
        cleanup();
        reject(new Error('KOSIS API script load error'));
      }
    };

    script.src = url + `&callback=${cbName}`;
    document.head.appendChild(script);
  });
}

// ─── 베이스 URL ───────────────────────────────────────────────────────────────
const BASE = 'https://kosis.kr/openapi/Param/statisticsParameterData.do';

// ─── 1. 주민등록인구 (시도별) ─────────────────────────────────────────────────
// orgId=101, tblId=DT_1B04005N: 행정구역별 주민등록인구
async function fetchPopulation() {
  const url = `${BASE}?method=getList&apiKey=${KOSIS_API_KEY}` +
    `&itmId=T00&objL1=${SIDO_CODES}&objL2=ALL&objL3=000` +
    `&format=jsonp&jsonVD=Y&prdSe=Y&newEstPrdCnt=1` +
    `&orgId=101&tblId=DT_1B04005N`;
  return jsonpFetch(url);
}

// ─── 2. 지역내총생산(GRDP) ────────────────────────────────────────────────────
// orgId=101, tblId=DT_1C65: 시도별 지역내총생산
async function fetchGRDP() {
  const url = `${BASE}?method=getList&apiKey=${KOSIS_API_KEY}` +
    `&itmId=T1&objL1=ALL` +
    `&format=jsonp&jsonVD=Y&prdSe=Y&newEstPrdCnt=1` +
    `&orgId=101&tblId=DT_1C65`;
  return jsonpFetch(url);
}

// ─── 3. 고용률/실업률 ─────────────────────────────────────────────────────────
// orgId=101, tblId=DT_1DA7002S: 시도별 고용통계
async function fetchEmployment() {
  const url = `${BASE}?method=getList&apiKey=${KOSIS_API_KEY}` +
    `&itmId=T2&objL1=ALL` +
    `&format=jsonp&jsonVD=Y&prdSe=Y&newEstPrdCnt=1` +
    `&orgId=101&tblId=DT_1DA7002S`;
  return jsonpFetch(url);
}

// ─── 4. 연령별 인구 (5세 계급별) ─────────────────────────────────────────────
// orgId=101, tblId=DT_1B04005N: 행정구역(읍면동)별/5세별 주민등록인구
// itmId=T00 (총인구), objL2=ALL (성별), objL3=각 연령대 코드
// 시도 수준 → objL1을 시도 코드 (2자리 or 5자리) 로 설정
async function fetchAgePopulation() {
  // 연령 코드: 0~6세 = 0005+0510+... (0세,1세,...,6세)
  // KOSIS 5세 계급: 0000(0-4), 0005(5-9), 0010(10-14), 0015(15-19),
  //                0020(20-24), 0025(25-29), 0030(30-34), 0035(35-39),
  //                0040(40-44), 0045(45-49), 0050(50-54), 0055(55-59),
  //                0060(60-64), 0065(65-69), 0070(70-74), 0075(75-79),
  //                0080(80-84), 0085(85+)
  const ageGroups = '0000+0005+0010+0015+0020+0025+0030+0035+0040+0045+0050+0055+0060+0065+0070+0075+0080+0085';
  const url = `${BASE}?method=getList&apiKey=${KOSIS_API_KEY}` +
    `&itmId=T00&objL1=${SIDO_CODES}&objL2=ALL&objL3=${ageGroups}` +
    `&format=jsonp&jsonVD=Y&prdSe=Y&newEstPrdCnt=1` +
    `&orgId=101&tblId=DT_1B04005N`;
  return jsonpFetch(url);
}

// ─── 데이터 파싱 & 적용 ───────────────────────────────────────────────────────
function applyAgePopulation(data) {
  if (!Array.isArray(data)) return;

  // 시도별 연령 데이터 집계
  const regionAgeData = {};
  data.forEach(item => {
    const regionId = SIDO_CODE_MAP[item.C1] || NAME_TO_REGION[item.C1_NM];
    if (!regionId) return;
    if (!regionAgeData[regionId]) regionAgeData[regionId] = {};

    const ageCode = item.C3; // 연령 코드
    const val = parseInt((item.DT||'').replace(/,/g,''));
    if (!isNaN(val)) {
      regionAgeData[regionId][ageCode] = (regionAgeData[regionId][ageCode]||0) + val;
    }
  });

  // 집계된 데이터를 연령 그룹으로 변환
  Object.entries(regionAgeData).forEach(([regionId, ageCounts]) => {
    const region = KOREA_DATA.regions.find(r => r.id === regionId);
    if (!region) return;

    // 미취학(0-6): 0~4세 + 5~9세 일부 → 0000(0-4), 0005(5세부터) 일부 근사
    const g0004 = ageCounts['0000'] || 0;
    const g0509 = ageCounts['0005'] || 0;
    const preschool = g0004 + Math.round(g0509 * 0.4); // 5-6세 약 40%

    // 학령인구(7-18): 5-9세 나머지 + 10-14 + 15-19
    const schoolAge = Math.round(g0509 * 0.6) + (ageCounts['0010']||0) + (ageCounts['0015']||0);

    // 청년(19-34): 20-24 + 25-29 + 30-34 + 15-19의 일부
    const youth = (ageCounts['0020']||0) + (ageCounts['0025']||0) + (ageCounts['0030']||0) + Math.round((ageCounts['0015']||0)*0.2);

    // 중장년(35-64): 35-39 + 40-44 + ... + 60-64
    const middleAge = ['0035','0040','0045','0050','0055','0060'].reduce((s,k)=>s+(ageCounts[k]||0),0);

    // 노년(65+): 65-69 + 70-74 + ... + 85+
    const elderly = ['0065','0070','0075','0080','0085'].reduce((s,k)=>s+(ageCounts[k]||0),0);

    if (preschool+schoolAge+youth+middleAge+elderly > 0) {
      region.demographics = { preschool, schoolAge, youth, middleAge, elderly };
    }
  });

  KOSIS_STATUS.demographics = true;
  updateStatusBadge();
  rerenderUI();
}

function applyPopulation(data) {
  if (!Array.isArray(data)) return;

  // 시도 코드 or 이름으로 매핑
  data.forEach(item => {
    const regionId = SIDO_CODE_MAP[item.C1] || NAME_TO_REGION[item.C1_NM];
    if (!regionId) return;

    const region = KOREA_DATA.regions.find(r => r.id === regionId);
    if (!region) return;

    const val = parseInt((item.DT || '').replace(/,/g, ''));
    if (!isNaN(val) && val > 0) {
      region.population = val;
    }
  });
  KOSIS_STATUS.population = true;
  updateStatusBadge();
  rerenderUI();
}

function applyGRDP(data) {
  if (!Array.isArray(data)) return;

  data.forEach(item => {
    const regionId = SIDO_CODE_MAP[item.C1] || NAME_TO_REGION[item.C1_NM];
    if (!regionId) return;

    const region = KOREA_DATA.regions.find(r => r.id === regionId);
    if (!region) return;

    // 단위: 십억원 → 조원으로 변환
    const val = parseFloat((item.DT || '').replace(/,/g, ''));
    if (!isNaN(val) && val > 0) {
      region.gdp = parseFloat((val / 1000).toFixed(1));
      // 1인당 GRDP 재계산 (달러, 1340원/달러 기준)
      region.gdpPerCapita = Math.round((val * 1e9 / 1340) / region.population);
    }
  });
  KOSIS_STATUS.grdp = true;
  updateStatusBadge();
  rerenderUI();
}

function applyEmployment(data) {
  if (!Array.isArray(data)) return;

  data.forEach(item => {
    const regionId = SIDO_CODE_MAP[item.C1] || NAME_TO_REGION[item.C1_NM];
    if (!regionId) return;

    const region = KOREA_DATA.regions.find(r => r.id === regionId);
    if (!region) return;

    const val = parseFloat((item.DT || '').replace(/,/g, ''));
    if (!isNaN(val) && val > 0) {
      region.unemployment = val;
    }
  });
  KOSIS_STATUS.employment = true;
  updateStatusBadge();
  rerenderUI();
}

// ─── UI 업데이트 헬퍼 ─────────────────────────────────────────────────────────
function rerenderUI() {
  renderSidebar();
  renderHeaderStats();
  updateMarkersForMode();

  if (selectedRegion) {
    const fresh = KOREA_DATA.regions.find(r => r.id === selectedRegion.id);
    if (fresh) {
      selectedRegion = fresh;
      renderDetail();
    }
  }
}

function updateStatusBadge() {
  const badge = document.getElementById('kosis-status-badge');
  if (!badge) return;

  const ok = Object.values(KOSIS_STATUS).filter(Boolean).length;
  const total = Object.keys(KOSIS_STATUS).length;

  if (ok === 0) {
    badge.textContent = '정적 데이터';
    badge.style.background = '#334155';
    badge.style.color = '#94a3b8';
  } else if (ok < total) {
    badge.textContent = `KOSIS 연동 중 (${ok}/${total})`;
    badge.style.background = '#92400e';
    badge.style.color = '#fcd34d';
  } else {
    badge.textContent = 'KOSIS 실시간 데이터';
    badge.style.background = '#064e3b';
    badge.style.color = '#6ee7b7';
  }
}

function showLoadingBanner(show) {
  const banner = document.getElementById('kosis-loading-banner');
  if (banner) banner.style.display = show ? 'flex' : 'none';
}

// ─── 메인 초기화 ──────────────────────────────────────────────────────────────
async function initKOSIS() {
  showLoadingBanner(true);

  const calls = [
    fetchPopulation().then(applyPopulation).catch(e => console.warn('[KOSIS 인구]', e.message)),
    fetchGRDP().then(applyGRDP).catch(e => console.warn('[KOSIS GRDP]', e.message)),
    fetchEmployment().then(applyEmployment).catch(e => console.warn('[KOSIS 고용]', e.message)),
    fetchAgePopulation().then(applyAgePopulation).catch(e => console.warn('[KOSIS 연령별인구]', e.message))
  ];

  await Promise.allSettled(calls);
  showLoadingBanner(false);
  updateStatusBadge();
}
