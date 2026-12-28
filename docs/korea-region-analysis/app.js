// ─── State ───────────────────────────────────────────────────────────────────
let selectedRegion = null;
let currentTab = 'overview';
let mapMode = 'population';
let currentFilter = 'all';
let chartGdp = null, chartGdpPc = null, chartSub = null;
let chartAge = null, chartClosedSchool = null, chartSchoolCompare = null;
let markers = {};

// ─── Map Init ─────────────────────────────────────────────────────────────────
const map = L.map('map', { zoomControl: false, preferCanvas: true }).setView([36.5, 127.8], 7);

L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
  attribution: '&copy; <a href="https://carto.com/">CARTO</a>',
  subdomains: 'abcd', maxZoom: 19
}).addTo(map);

L.control.zoom({ position: 'bottomright' }).addTo(map);

// ─── Markers ──────────────────────────────────────────────────────────────────
function createMarker(region) {
  const maxPop = Math.max(...KOREA_DATA.regions.map(r => r.population));
  const radius = 8 + (region.population / maxPop) * 22;

  const icon = L.divIcon({
    className: '',
    html: `<div style="width:${radius*2}px;height:${radius*2}px;background:${region.color}33;border:2px solid ${region.color};border-radius:50%;display:flex;align-items:center;justify-content:center;cursor:pointer;" data-id="${region.id}">
      <div style="width:${radius*.5}px;height:${radius*.5}px;background:${region.color};border-radius:50%"></div></div>`,
    iconSize: [radius*2, radius*2], iconAnchor: [radius, radius]
  });

  const marker = L.marker([region.lat, region.lng], { icon }).addTo(map);
  marker.bindTooltip(`<strong>${region.name}</strong><br>인구: ${fmtNum(region.population)}명`, {
    permanent: false, direction: 'top', offset: [0, -radius]
  });
  marker.on('click', () => selectRegion(region.id));
  return marker;
}

function initMarkers() {
  KOREA_DATA.regions.forEach(r => { markers[r.id] = createMarker(r); });
}

function updateMarkersForMode() {
  KOREA_DATA.regions.forEach(region => {
    const maxVal = Math.max(...KOREA_DATA.regions.map(r => r[mapMode]));
    const minVal = Math.min(...KOREA_DATA.regions.map(r => r[mapMode]));
    const ratio = (region[mapMode] - minVal) / (maxVal - minVal);
    const color = interpolateColor('#1e3a5f', '#0ea5e9', ratio);
    const radius = 8 + ratio * 22;
    const icon = L.divIcon({
      className: '',
      html: `<div style="width:${radius*2}px;height:${radius*2}px;background:${color}55;border:2px solid ${color};border-radius:50%;display:flex;align-items:center;justify-content:center;cursor:pointer;" data-id="${region.id}">
        <div style="width:${radius*.5}px;height:${radius*.5}px;background:${color};border-radius:50%"></div></div>`,
      iconSize: [radius*2, radius*2], iconAnchor: [radius, radius]
    });
    markers[region.id].setIcon(icon);
    const labels = { population:'인구', gdp:'GDP', tourists:'관광객' };
    const val = mapMode==='gdp' ? `${region[mapMode]}조원` : `${fmtNum(region[mapMode])}명`;
    markers[region.id].setTooltipContent(`<strong>${region.name}</strong><br>${labels[mapMode]}: ${val}`);
  });
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
function fmtNum(n) {
  if (n >= 100000000) return (n/100000000).toFixed(1)+'억';
  if (n >= 10000) return (n/10000).toFixed(0)+'만';
  return n.toLocaleString('ko-KR');
}
function fmtNumFull(n) { return n.toLocaleString('ko-KR'); }

function interpolateColor(c1, c2, t) {
  const h = s => parseInt(s, 16);
  const r1=h(c1.slice(1,3)),g1=h(c1.slice(3,5)),b1=h(c1.slice(5,7));
  const r2=h(c2.slice(1,3)),g2=h(c2.slice(3,5)),b2=h(c2.slice(5,7));
  return `#${Math.round(r1+(r2-r1)*t).toString(16).padStart(2,'0')}${Math.round(g1+(g2-g1)*t).toString(16).padStart(2,'0')}${Math.round(b1+(b2-b1)*t).toString(16).padStart(2,'0')}`;
}

function getRank(regionId, key) {
  return [...KOREA_DATA.regions].sort((a,b)=>b[key]-a[key]).findIndex(r=>r.id===regionId)+1;
}

function getFilteredRegions() {
  let list = [...KOREA_DATA.regions];
  if (currentFilter !== 'all') list = list.filter(r => r.type === currentFilter);
  const q = document.getElementById('search-input').value.trim();
  if (q) list = list.filter(r => r.name.includes(q));
  const sort = document.getElementById('sort-select').value;
  list.sort((a,b) => b[sort]-a[sort]);
  return list;
}

// ─── Sidebar ──────────────────────────────────────────────────────────────────
function renderSidebar() {
  const list = getFilteredRegions();
  const el = document.getElementById('region-list');
  el.innerHTML = '';
  const sortKey = document.getElementById('sort-select').value;
  const maxVal = Math.max(...list.map(r => r[sortKey]));
  list.forEach((region, i) => {
    const pct = ((region[sortKey]/maxVal)*100).toFixed(0);
    const isActive = selectedRegion && selectedRegion.id === region.id;
    const div = document.createElement('div');
    div.className = `region-item px-3 py-2.5 cursor-pointer ${isActive?'active':''}`;
    div.innerHTML = `
      <div class="flex items-center gap-2 mb-1">
        <span class="text-xs font-bold" style="color:#64748b;min-width:16px">${i+1}</span>
        <div class="w-2.5 h-2.5 rounded-full flex-shrink-0" style="background:${region.color}"></div>
        <span class="text-sm font-semibold flex-1 truncate">${region.name}</span>
        <span class="text-xs px-1.5 py-0.5 rounded" style="background:#334155;color:#94a3b8;font-size:10px">${region.type}</span>
      </div>
      <div class="ml-6">
        <div class="flex justify-between text-xs mb-1" style="color:#94a3b8">
          <span>${getSortLabel(sortKey)}</span>
          <span>${getSortValue(region,sortKey)}</span>
        </div>
        <div class="rank-bar-bg"><div class="rank-bar-fill" style="width:${pct}%;background:${region.color}88"></div></div>
      </div>`;
    div.onclick = () => selectRegion(region.id);
    el.appendChild(div);
  });
}

function getSortLabel(key) {
  return { population:'인구', gdp:'GDP', gdpPerCapita:'1인당GDP', tourists:'관광객', area:'면적' }[key]||key;
}
function getSortValue(region, key) {
  if (key==='population') return fmtNum(region.population)+'명';
  if (key==='gdp') return region.gdp+'조원';
  if (key==='gdpPerCapita') return '$'+region.gdpPerCapita.toLocaleString();
  if (key==='tourists') return fmtNum(region.tourists)+'명';
  if (key==='area') return region.area.toLocaleString()+'km²';
  return region[key];
}

// ─── Select Region ────────────────────────────────────────────────────────────
function selectRegion(id) {
  selectedRegion = KOREA_DATA.regions.find(r => r.id === id);
  if (!selectedRegion) return;
  document.getElementById('default-panel').classList.add('hidden');
  const detail = document.getElementById('region-detail');
  detail.classList.remove('hidden');
  detail.classList.add('flex');
  map.flyTo([selectedRegion.lat, selectedRegion.lng], 9, { duration: 1.2 });
  renderSidebar();
  renderDetail();
  switchTab(currentTab);
}

function closeDetail() {
  selectedRegion = null;
  document.getElementById('default-panel').classList.remove('hidden');
  const detail = document.getElementById('region-detail');
  detail.classList.add('hidden');
  detail.classList.remove('flex');
  renderSidebar();
  map.flyTo([36.5, 127.8], 7, { duration: 1 });
}

function renderDetail() {
  const r = selectedRegion;
  document.getElementById('detail-color-dot').style.background = r.color;
  document.getElementById('detail-type').textContent = r.type;
  document.getElementById('detail-name').textContent = r.name;
  document.getElementById('detail-desc').textContent = r.description;

  // Overview
  document.getElementById('ov-population').textContent = fmtNumFull(r.population)+'명';
  document.getElementById('ov-population-rank').textContent = `전국 ${getRank(r.id,'population')}위`;
  document.getElementById('ov-area').textContent = r.area.toLocaleString();
  document.getElementById('ov-density').textContent = parseInt(r.population/r.area).toLocaleString();
  document.getElementById('ov-tourists').textContent = fmtNum(r.tourists)+'명';
  document.getElementById('ov-tourists-rank').textContent = `전국 ${getRank(r.id,'tourists')}위`;

  document.getElementById('ov-landmarks').innerHTML = r.landmarks.map(l =>
    `<span class="badge text-xs" style="background:#1e3a5f;color:#7dd3fc;border:1px solid #0ea5e933">${l}</span>`).join('');
  document.getElementById('ov-industries').innerHTML = r.industries.map(ind =>
    `<span class="badge text-xs" style="background:#1e2d1e;color:#86efac;border:1px solid #22c55e33">${ind}</span>`).join('');

  const rankFields = [
    { key:'population', label:'인구', unit:'명' },
    { key:'gdp', label:'GDP', unit:'조원' },
    { key:'gdpPerCapita', label:'1인당 GDP', unit:'$' },
    { key:'tourists', label:'관광객', unit:'명' }
  ];
  document.getElementById('ov-ranks').innerHTML = rankFields.map(f => {
    const rank = getRank(r.id, f.key);
    const maxVal = Math.max(...KOREA_DATA.regions.map(x => x[f.key]));
    const pct = (r[f.key]/maxVal*100).toFixed(0);
    const color = rank<=3?'#f59e0b':rank<=7?'#0ea5e9':'#64748b';
    return `<div>
      <div class="flex justify-between text-xs mb-1.5">
        <span style="color:#94a3b8">${f.label}</span>
        <div class="flex items-center gap-2">
          <span style="color:#f1f5f9;font-size:10px">${f.key==='gdpPerCapita'?'$'+r[f.key].toLocaleString():fmtNum(r[f.key])+f.unit}</span>
          <span class="badge" style="background:${color}22;color:${color};font-size:10px">${rank}위</span>
        </div>
      </div>
      <div class="rank-bar-bg"><div class="rank-bar-fill" style="width:${pct}%;background:${color}"></div></div>
    </div>`;
  }).join('');

  // Economy
  document.getElementById('ec-gdp').textContent = r.gdp+'조원';
  document.getElementById('ec-gdppc').textContent = '$'+r.gdpPerCapita.toLocaleString();
  document.getElementById('ec-unemployment').textContent = r.unemployment+'%';
  document.getElementById('ec-unemployment-bar').style.width = (r.unemployment/10*100)+'%';

  // Demography
  const dm = r.demographics;
  const total = dm.preschool + dm.schoolAge + dm.youth + dm.middleAge + dm.elderly;
  const pct = v => ((v/total)*100).toFixed(1)+'%';
  document.getElementById('dm-preschool').textContent = fmtNum(dm.preschool)+'명';
  document.getElementById('dm-preschool-pct').textContent = `전체의 ${pct(dm.preschool)}`;
  document.getElementById('dm-schoolage').textContent = fmtNum(dm.schoolAge)+'명';
  document.getElementById('dm-schoolage-pct').textContent = `전체의 ${pct(dm.schoolAge)}`;
  document.getElementById('dm-youth').textContent = fmtNum(dm.youth)+'명';
  document.getElementById('dm-youth-pct').textContent = `전체의 ${pct(dm.youth)}`;
  document.getElementById('dm-middleage').textContent = fmtNum(dm.middleAge)+'명';
  document.getElementById('dm-middleage-pct').textContent = `전체의 ${pct(dm.middleAge)}`;
  document.getElementById('dm-elderly').textContent = fmtNum(dm.elderly)+'명';
  document.getElementById('dm-elderly-pct').textContent = `전체의 ${pct(dm.elderly)}`;

  // Demography compare bars
  const natAvg = {
    preschool: 3.8, schoolAge: 10.9, youth: 18.2, middleAge: 42.8, elderly: 18.4
  };
  const dmKeys = ['preschool','schoolAge','youth','middleAge','elderly'];
  const dmLabels = ['미취학(0-6)','학령(7-18)','청년(19-34)','중장년(35-64)','노년(65+)'];
  const dmColors = ['#f59e0b','#3b82f6','#10b981','#6366f1','#ef4444'];
  const dmNatKeys = ['preschool','schoolAge','youth','middleAge','elderly'];
  document.getElementById('dm-compare').innerHTML = dmKeys.map((k,i) => {
    const regionPct = (dm[k]/total*100).toFixed(1);
    const nat = natAvg[dmNatKeys[i]];
    const diff = (regionPct - nat).toFixed(1);
    const diffColor = diff > 0 ? '#22c55e' : '#ef4444';
    return `<div class="stat-card py-2">
      <div class="flex justify-between items-center mb-1.5">
        <div class="flex items-center gap-1.5">
          <div class="w-2 h-2 rounded-full" style="background:${dmColors[i]}"></div>
          <span class="text-xs">${dmLabels[i]}</span>
        </div>
        <div class="flex items-center gap-2 text-xs">
          <span class="font-bold">${regionPct}%</span>
          <span style="color:${diffColor};font-size:10px">(전국평균 ${nat}% 대비 ${diff>0?'+':''}${diff}%)</span>
        </div>
      </div>
      <div class="rank-bar-bg">
        <div class="rank-bar-fill" style="width:${Math.min(regionPct/50*100,100)}%;background:${dmColors[i]}"></div>
      </div>
    </div>`;
  }).join('');

  // School
  const sc = r.schools;
  document.getElementById('sc-elem').textContent = sc.elementary;
  document.getElementById('sc-mid').textContent = sc.middle;
  document.getElementById('sc-high').textContent = sc.high;
  document.getElementById('sc-special').textContent = (sc.special||0)+(sc.vocational||0);
  document.getElementById('sc-closed').textContent = sc.closed+'개';
  document.getElementById('sc-idle').textContent = sc.idle+'개';

  const totalSchools = sc.elementary + sc.middle + sc.high;
  const studentsPerSchool = Math.round(dm.schoolAge / totalSchools);
  document.getElementById('sc-ratio').innerHTML = `
    <div class="stat-card py-2.5">
      <div class="flex justify-between text-xs"><span style="color:#94a3b8">학교당 학령인구</span><span class="font-bold">${studentsPerSchool.toLocaleString()}명</span></div>
    </div>
    <div class="stat-card py-2.5">
      <div class="flex justify-between text-xs"><span style="color:#94a3b8">총 학교 수 (초·중·고)</span><span class="font-bold">${totalSchools.toLocaleString()}개</span></div>
    </div>
    <div class="stat-card py-2.5">
      <div class="flex justify-between text-xs"><span style="color:#94a3b8">폐교 비율</span><span class="font-bold" style="color:#ef4444">${(sc.closed/totalSchools*100).toFixed(1)}%</span></div>
    </div>`;

  // Charts
  renderChartGdp();
  renderChartGdpPc();
  renderChartSubregion();
  renderChartAge();
  renderChartClosedSchool();
  renderChartSchoolCompare();
}

// ─── Charts ───────────────────────────────────────────────────────────────────
const chartDefaults = {
  responsive: true, maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    tooltip: { backgroundColor:'#1e293b', borderColor:'#475569', borderWidth:1, titleColor:'#f1f5f9', bodyColor:'#94a3b8' }
  },
  scales: {
    x: { ticks:{ color:'#94a3b8', font:{size:10} }, grid:{ color:'#334155' } },
    y: { ticks:{ color:'#94a3b8', font:{size:10} }, grid:{ color:'#334155' } }
  }
};

function renderChartGdp() {
  if (chartGdp) chartGdp.destroy();
  const sorted = [...KOREA_DATA.regions].sort((a,b)=>b.gdp-a.gdp).slice(0,8);
  chartGdp = new Chart(document.getElementById('chart-gdp').getContext('2d'), {
    type:'bar',
    data: {
      labels: sorted.map(r => r.name.replace(/(광역시|특별시|특별자치시|특별자치도|도)$/,'')),
      datasets: [{ data:sorted.map(r=>r.gdp), backgroundColor:sorted.map(r=>r.id===selectedRegion?.id?r.color:r.color+'66'), borderColor:sorted.map(r=>r.color), borderWidth:1, borderRadius:4 }]
    },
    options: { ...chartDefaults, scales:{ ...chartDefaults.scales, y:{ ...chartDefaults.scales.y, title:{display:true,text:'조 원',color:'#64748b',font:{size:10}} } } }
  });
}

function renderChartGdpPc() {
  if (chartGdpPc) chartGdpPc.destroy();
  const sorted = [...KOREA_DATA.regions].sort((a,b)=>b.gdpPerCapita-a.gdpPerCapita).slice(0,8);
  chartGdpPc = new Chart(document.getElementById('chart-gdppc').getContext('2d'), {
    type:'bar',
    data: {
      labels: sorted.map(r => r.name.replace(/(광역시|특별시|특별자치시|특별자치도|도)$/,'')),
      datasets: [{ data:sorted.map(r=>r.gdpPerCapita), backgroundColor:sorted.map(r=>r.id===selectedRegion?.id?r.color:r.color+'66'), borderColor:sorted.map(r=>r.color), borderWidth:1, borderRadius:4 }]
    },
    options: { ...chartDefaults, scales:{ ...chartDefaults.scales, y:{ ...chartDefaults.scales.y, title:{display:true,text:'USD',color:'#64748b',font:{size:10}} } } }
  });
}

function renderChartSubregion() {
  if (chartSub) chartSub.destroy();
  const r = selectedRegion;
  const sub = r.subRegions.sort((a,b)=>b.population-a.population);
  chartSub = new Chart(document.getElementById('chart-subregion').getContext('2d'), {
    type:'doughnut',
    data: {
      labels: sub.map(s=>s.name),
      datasets: [{ data:sub.map(s=>s.population), backgroundColor:sub.map((_,i)=>`hsla(${i/sub.length*360},70%,55%,0.8)`), borderWidth:0 }]
    },
    options: {
      responsive:true, maintainAspectRatio:false,
      plugins: {
        legend:{ position:'right', labels:{color:'#94a3b8',font:{size:10},boxWidth:10,padding:8} },
        tooltip:{ backgroundColor:'#1e293b', borderColor:'#475569', borderWidth:1, titleColor:'#f1f5f9', bodyColor:'#94a3b8',
          callbacks:{ label: ctx => ` ${fmtNumFull(ctx.parsed)}명` } }
      }
    }
  });

  const listEl = document.getElementById('subregion-list');
  const maxPop = Math.max(...sub.map(s=>s.population));
  listEl.innerHTML = sub.map((s,i) => {
    const pct = (s.population/maxPop*100).toFixed(0);
    const color = `hsl(${i/sub.length*360},70%,55%)`;
    const closedBadge = s.schools?.closed > 0
      ? `<span class="badge" style="background:#ef444422;color:#ef4444;font-size:10px">폐교 ${s.schools.closed}개</span>` : '';
    return `<div class="stat-card py-2.5 cursor-pointer hover:scale-[1.01] transition-transform"
        onclick="openSubModal('${r.id}','${s.id||i}')">
      <div class="flex justify-between items-center mb-1.5">
        <div class="flex items-center gap-2">
          <div class="w-2 h-2 rounded-full" style="background:${color}"></div>
          <span class="text-sm font-medium">${s.name}</span>
          ${closedBadge}
        </div>
        <span class="text-xs" style="color:#94a3b8">${fmtNumFull(s.population)}명</span>
      </div>
      <div class="rank-bar-bg"><div class="rank-bar-fill" style="width:${pct}%;background:${color}"></div></div>
    </div>`;
  }).join('');
}

function renderChartAge() {
  if (chartAge) chartAge.destroy();
  const r = selectedRegion;
  const dm = r.demographics;
  chartAge = new Chart(document.getElementById('chart-age').getContext('2d'), {
    type:'doughnut',
    data: {
      labels: ['미취학(0-6)','학령(7-18)','청년(19-34)','중장년(35-64)','노년(65+)'],
      datasets: [{
        data: [dm.preschool, dm.schoolAge, dm.youth, dm.middleAge, dm.elderly],
        backgroundColor: ['#f59e0b88','#3b82f688','#10b98188','#6366f188','#ef444488'],
        borderColor: ['#f59e0b','#3b82f6','#10b981','#6366f1','#ef4444'],
        borderWidth: 1
      }]
    },
    options: {
      responsive:true, maintainAspectRatio:false,
      plugins: {
        legend:{ position:'right', labels:{color:'#94a3b8',font:{size:10},boxWidth:10,padding:6} },
        tooltip:{ backgroundColor:'#1e293b', borderColor:'#475569', borderWidth:1, titleColor:'#f1f5f9', bodyColor:'#94a3b8',
          callbacks:{ label: ctx => ` ${fmtNum(ctx.parsed)}명 (${(ctx.parsed/(dm.preschool+dm.schoolAge+dm.youth+dm.middleAge+dm.elderly)*100).toFixed(1)}%)` } }
      }
    }
  });
}

function renderChartClosedSchool() {
  if (chartClosedSchool) chartClosedSchool.destroy();
  const r = selectedRegion;
  const sub = r.subRegions.filter(s=>s.schools?.closed>0).sort((a,b)=>b.schools.closed-a.schools.closed).slice(0,8);
  if (sub.length === 0) {
    const canvas = document.getElementById('chart-closed-school');
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.fillStyle = '#64748b';
    ctx.font = '13px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('폐교 없음', canvas.width/2, canvas.height/2);
    return;
  }
  chartClosedSchool = new Chart(document.getElementById('chart-closed-school').getContext('2d'), {
    type:'bar',
    data: {
      labels: sub.map(s=>s.name),
      datasets: [{ data:sub.map(s=>s.schools.closed), backgroundColor:'#ef444466', borderColor:'#ef4444', borderWidth:1, borderRadius:4 }]
    },
    options: { ...chartDefaults, scales:{ ...chartDefaults.scales, y:{ ...chartDefaults.scales.y, title:{display:true,text:'폐교 수',color:'#64748b',font:{size:10}} } } }
  });
}

function renderChartSchoolCompare() {
  if (chartSchoolCompare) chartSchoolCompare.destroy();
  const sorted = [...KOREA_DATA.regions].sort((a,b)=>b.schools.closed-a.schools.closed).slice(0,10);
  chartSchoolCompare = new Chart(document.getElementById('chart-school-compare').getContext('2d'), {
    type:'bar',
    data: {
      labels: sorted.map(r=>r.name.replace(/(광역시|특별시|특별자치시|특별자치도|도)$/,'')),
      datasets: [{ data:sorted.map(r=>r.schools.closed), backgroundColor:sorted.map(r=>r.id===selectedRegion?.id?'#ef4444':'#ef444444'), borderColor:sorted.map(r=>r.id===selectedRegion?.id?'#ef4444':'#ef444466'), borderWidth:1, borderRadius:4 }]
    },
    options: { ...chartDefaults, scales:{ ...chartDefaults.scales, y:{ ...chartDefaults.scales.y, title:{display:true,text:'폐교 수',color:'#64748b',font:{size:10}} } } }
  });
}

// ─── Subregion Modal ───────────────────────────────────────────────────────────
function openSubModal(regionId, subId) {
  const r = KOREA_DATA.regions.find(x=>x.id===regionId);
  if (!r) return;
  const sub = r.subRegions.find(s=>s.id===subId) || r.subRegions[parseInt(subId)];
  if (!sub) return;

  document.getElementById('sub-modal-parent').textContent = r.name;
  document.getElementById('sub-modal-name').textContent = sub.name;
  document.getElementById('sub-modal-pop').textContent = fmtNumFull(sub.population)+'명';
  document.getElementById('sub-modal-pct').textContent = (sub.population/r.population*100).toFixed(1)+'%';

  const dm = sub.demographics;
  const total = dm ? dm.preschool+dm.schoolAge+dm.youth+dm.elderly+(dm.middleAge||0) : 0;
  document.getElementById('sub-modal-demographics').innerHTML = dm ? [
    { key:'preschool', label:'미취학(0-6)', color:'#f59e0b' },
    { key:'schoolAge', label:'학령(7-18)', color:'#3b82f6' },
    { key:'youth', label:'청년(19-34)', color:'#10b981' },
    { key:'elderly', label:'노년(65+)', color:'#ef4444' }
  ].map(({key,label,color}) => {
    const val = dm[key];
    const pct = (val/total*100).toFixed(1);
    return `<div class="stat-card py-2">
      <div class="flex justify-between items-center mb-1.5 text-xs">
        <div class="flex items-center gap-1.5"><div class="w-2 h-2 rounded-full" style="background:${color}"></div>${label}</div>
        <div class="flex items-center gap-1"><span class="font-bold">${fmtNum(val)}명</span><span style="color:#64748b">${pct}%</span></div>
      </div>
      <div class="rank-bar-bg"><div class="rank-bar-fill" style="width:${pct*2}%;background:${color}88"></div></div>
    </div>`;
  }).join('') : '<p class="text-xs" style="color:#64748b">데이터 없음</p>';

  const sc = sub.schools;
  document.getElementById('sub-modal-schools').innerHTML = sc ? [
    { label:'초등', val:sc.elementary, color:'#3b82f6' },
    { label:'중학교', val:sc.middle, color:'#10b981' },
    { label:'고등학교', val:sc.high, color:'#8b5cf6' }
  ].map(({label,val,color}) => `
    <div class="stat-card text-center py-2">
      <p class="text-xs mb-1" style="color:#94a3b8">${label}</p>
      <p class="font-bold text-lg" style="color:${color}">${val}</p>
      <p class="text-xs" style="color:#64748b">개교</p>
    </div>`).join('') : '';
  document.getElementById('sub-modal-closed').textContent = (sc?.closed||0)+'개';

  const modal = document.getElementById('subregion-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeSubModal() {
  const modal = document.getElementById('subregion-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

// ─── Tabs ──────────────────────────────────────────────────────────────────────
function switchTab(tab) {
  currentTab = tab;
  const tabs = ['overview','demography','school','economy','subregion'];
  tabs.forEach(t => {
    document.getElementById(`tab-content-${t}`).classList.toggle('hidden', t!==tab);
    document.getElementById(`tab-${t}`).classList.toggle('active', t===tab);
  });
}

// ─── Map Mode ─────────────────────────────────────────────────────────────────
function setMapMode(mode) {
  mapMode = mode;
  document.querySelectorAll('.map-mode-btn').forEach(btn => {
    const active = btn.dataset.mode === mode;
    btn.style.background = active ? '#0ea5e9' : '#334155';
    btn.style.color = active ? 'white' : '#94a3b8';
  });
  updateMarkersForMode();
}

// ─── Filter ───────────────────────────────────────────────────────────────────
function filterType(type) {
  currentFilter = type;
  document.querySelectorAll('.filter-btn').forEach(btn => {
    const active = btn.id === `filter-${type}`;
    btn.style.background = active ? '#0ea5e9' : '#334155';
    btn.style.color = active ? 'white' : '#94a3b8';
  });
  renderSidebar();
}

// ─── Header stats ─────────────────────────────────────────────────────────────
function renderHeaderStats() {
  const totalPop = KOREA_DATA.regions.reduce((s,r)=>s+r.population, 0);
  const totalGdp = KOREA_DATA.regions.reduce((s,r)=>s+r.gdp, 0);
  const totalTourists = KOREA_DATA.regions.reduce((s,r)=>s+r.tourists, 0);
  document.getElementById('total-pop').textContent = fmtNum(totalPop)+'명';
  document.getElementById('total-gdp').textContent = totalGdp.toFixed(0)+'조원';
  document.getElementById('total-tourists').textContent = fmtNum(totalTourists)+'명';
}

// ─── Compare ──────────────────────────────────────────────────────────────────
function openCompare() {
  const modal = document.getElementById('compare-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  renderCompare();
}

function closeCompare() {
  const modal = document.getElementById('compare-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function renderCompare() {
  const metrics = [
    { key:'population', label:'인구', fmt:r=>fmtNumFull(r.population)+'명' },
    { key:'gdp', label:'GDP', fmt:r=>r.gdp+'조원' },
    { key:'gdpPerCapita', label:'1인당GDP', fmt:r=>'$'+r.gdpPerCapita.toLocaleString() },
    { key:'tourists', label:'관광객', fmt:r=>fmtNum(r.tourists)+'명' },
    { key:'unemployment', label:'실업률', fmt:r=>r.unemployment+'%' },
    { key:'closed', label:'폐교', fmt:r=>r.schools.closed+'개', getVal:r=>r.schools.closed }
  ];
  const regions = [...KOREA_DATA.regions].sort((a,b)=>b.population-a.population);
  document.getElementById('compare-content').innerHTML = `
    <div class="overflow-x-auto">
      <table class="w-full text-sm">
        <thead>
          <tr style="border-bottom:1px solid #475569">
            <th class="text-left py-2 pr-4 font-semibold text-xs" style="color:#94a3b8;min-width:100px">지역</th>
            ${metrics.map(m=>`<th class="text-right py-2 px-2 font-semibold text-xs" style="color:#94a3b8;white-space:nowrap">${m.label}</th>`).join('')}
          </tr>
        </thead>
        <tbody>
          ${regions.map(r=>`
            <tr class="border-b" style="border-color:#334155;cursor:pointer" onclick="closeCompare();selectRegion('${r.id}')"
                onmouseover="this.style.background='#334155'" onmouseout="this.style.background=''">
              <td class="py-2.5 pr-4">
                <div class="flex items-center gap-2">
                  <div class="w-2 h-2 rounded-full flex-shrink-0" style="background:${r.color}"></div>
                  <span class="font-medium" style="white-space:nowrap">${r.name}</span>
                </div>
              </td>
              ${metrics.map(m=>{
                const val = m.getVal ? m.getVal(r) : r[m.key];
                const maxVal = Math.max(...regions.map(x=>m.getVal?m.getVal(x):x[m.key]));
                const pct = (val/maxVal*100).toFixed(0);
                const isClosedCol = m.key==='closed';
                return `<td class="text-right py-2.5 px-2" style="white-space:nowrap">
                  <div style="${isClosedCol&&val>50?'color:#ef4444;font-weight:700':''}">${m.fmt(r)}</div>
                  <div class="rank-bar-bg mt-1" style="min-width:60px">
                    <div class="rank-bar-fill" style="width:${pct}%;background:${isClosedCol?'#ef444488':r.color+'88'}"></div>
                  </div>
                </td>`;
              }).join('')}
            </tr>`).join('')}
        </tbody>
      </table>
    </div>
    <p class="text-xs mt-3 text-center" style="color:#475569">행을 클릭하면 해당 지역 상세 페이지로 이동합니다</p>`;
}

// ─── Event Listeners ──────────────────────────────────────────────────────────
document.getElementById('search-input').addEventListener('input', renderSidebar);
document.getElementById('sort-select').addEventListener('change', renderSidebar);

function openDataInfo() {
  const m = document.getElementById('data-info-modal');
  m.classList.remove('hidden'); m.classList.add('flex');
}
function closeDataInfo() {
  const m = document.getElementById('data-info-modal');
  m.classList.add('hidden'); m.classList.remove('flex');
}

document.getElementById('compare-modal').addEventListener('click', function(e) {
  if (e.target===this) closeCompare();
});
document.getElementById('data-info-modal').addEventListener('click', function(e) {
  if (e.target===this) closeDataInfo();
});
document.getElementById('subregion-modal').addEventListener('click', function(e) {
  if (e.target===this) closeSubModal();
});

// ─── Init ─────────────────────────────────────────────────────────────────────
renderHeaderStats();
initMarkers();
renderSidebar();

document.getElementById('filter-all').style.background = '#0ea5e9';
document.getElementById('filter-all').style.color = 'white';

initKOSIS();
