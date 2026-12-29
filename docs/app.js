/* at play 사이트 + 관리자 화면 */
(function () {
'use strict';
var CFG = window.CONFIG, SEED = window.SEED, DEMO = !CFG.API_URL;
var LOCAL = {}; // 방금 올린 이미지는 구글이 준비하는 동안 이 브라우저의 사본으로 보여 준다

/* ───────── 공통 도우미 ───────── */
function clone(o) { return JSON.parse(JSON.stringify(o)); }
function maker(doc) {
  return function (tag, props) {
    var e = doc.createElement(tag), i, k;
    for (k in props || {}) {
      if (props[k] === undefined || props[k] === null || props[k] === false) continue;
      if (/^on/.test(k)) e[k] = props[k];
      else if (k === 'text') e.textContent = props[k];
      else if (k === 'value') e.value = props[k];
      else e.setAttribute(k, props[k] === true ? '' : props[k]);
    }
    for (i = 2; i < arguments.length; i++) [arguments[i]].flat(9).forEach(function (c) { if (c) e.append(c); });
    return e;
  };
}
var h = maker(document);
function src(s, w) {
  s = String(s || '');
  if (LOCAL[s]) return LOCAL[s];
  if (/^drive:[\w-]+$/.test(s)) return 'https://drive.google.com/thumbnail?id=' + s.slice(6) + '&sz=w' + (w || 1600);
  if (/^assets\//.test(s)) {
    if (window.INLINE) return window.INLINE[s.slice(7)] || '';
    return CFG.ASSETS + (w && w <= 1000 && /(-g\d+|^assets\/covers\/.+)\.webp$/.test(s) ? 's/' : '') + s.slice(7); // s 폴더: 목록·갤러리용 작은 사진
  }
  return /^(https:\/\/|data:image\/)/.test(s) ? s : '';
}
function ytId(u) {
  var m = String(u || '').match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:[^#]*&)?v=|embed\/|shorts\/|live\/))([\w-]{11})/);
  return m ? m[1] : '';
}
function when(t) { return t ? new Date(t).toLocaleString('ko-KR', { timeZone: 'Asia/Seoul', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }) : ''; }

/* 블록 아래 여백(px). 값이 없으면 영상 40, 나머지 0 */
var GAPS = [[0, '없음'], [20, '좁게'], [40, '보통'], [80, '넓게'], [120, '아주 넓게']];
function gapOf(b) { return b.gap === undefined || b.gap === null ? (b.type === 'video' ? 40 : 0) : Number(b.gap) || 0; }

/* ───────── 방문자 화면 (미리보기도 같은 코드로 그린다) ───────── */
function Site(win, root, opt) {
  var doc = win.document, e = maker(doc), data = [], route = 'home', gals = [];
  function pic(s, alt, w, cls, first) {
    var im = e('img', { alt: alt || '', class: cls, loading: first ? 'eager' : 'lazy', fetchpriority: first ? 'high' : null, decoding: 'async', referrerpolicy: 'no-referrer' });
    im.onload = function () { im.classList.add('ok'); }; // 받는 동안에는 반짝이는 자리 표시
    im.onerror = function () { im.onerror = function () { im.classList.add('ok'); }; var full = src(s, 1600); if (full && im.getAttribute('src') !== full) im.src = full; else im.classList.add('ok'); };
    im.src = src(s, w); return im;
  }
  function dim(im, x) { if (x.w && x.h) { im.width = x.w; im.height = x.h; } return im; }
  function zoom(items, i) {
    var im = e('img', {}), d = e('dialog', { class: 'box', 'aria-label': '사진 크게 보기' });
    function show(n) { i = (n + items.length) % items.length; var x = items[i]; im.src = src(x.src, 2000); im.alt = x.alt || ''; im.className = x.h > x.w * 1.3 ? '' : 'fit'; }
    d.append(e('button', { class: 'x', text: '×', 'aria-label': '닫기', onclick: function () { d.close(); } }), im);
    if (items.length > 1) d.append(e('button', { class: 'p', text: '‹', 'aria-label': '이전 사진', onclick: function () { show(i - 1); } }), e('button', { class: 'n', text: '›', 'aria-label': '다음 사진', onclick: function () { show(i + 1); } }));
    d.onclick = function (v) { if (v.target === d) d.close(); };
    d.onkeydown = function (v) { if (items.length > 1 && v.key === 'ArrowLeft') show(i - 1); if (items.length > 1 && v.key === 'ArrowRight') show(i + 1); };
    d.onclose = function () { d.remove(); };
    root.append(d); show(i); d.showModal();
  }
  function layout(g) {
    var W = g.el.clientWidth, per = W < 700 ? 0 : g.per, rows = [[]], sum = 0, N = g.btns.length;
    if (!W) return;
    g.el.querySelectorAll('i').forEach(function (x) { x.remove(); });
    g.btns.forEach(function (b, k) {
      var r = g.items[k].w && g.items[k].h ? g.items[k].w / g.items[k].h : 1.5, row = rows[rows.length - 1];
      b.style.flexGrow = r; row.push(b); sum += r;
      if (k < N - 1 && (per ? row.length >= per : (W - 8 * row.length) / sum <= (W < 700 ? 180 : 260))) { rows.push([]); sum = 0; }
    });
    var z = rows.length - 1; // 마지막 줄에 한 장만 남으면 앞줄과 나눠 놓는다
    if (z > 0 && rows[z].length === 1) { if (rows[z - 1].length > 2) rows[z].unshift(rows[z - 1].pop()); else if (rows[z - 1].length === 2) rows[z - 1].push(rows.pop()[0]); }
    rows.slice(0, -1).forEach(function (r) { r[r.length - 1].after(e('i')); });
  }
  function block(b, name, first) {
    if (b.type === 'image') {
      if (!b.src) return null;
      var im = pic(b.src, b.alt || name, 1600, '', first), inner = im;
      dim(im, b);
      if (b.srcMobile) { inner = e('picture', {}, e('source', { media: '(max-width:760px)', srcset: src(b.srcMobile, 1200) }), im); }
      return e('button', { class: 'shot', 'aria-label': (b.alt || name) + ' 크게 보기', onclick: function () { zoom([b], 0); } }, inner);
    }
    if (b.type === 'gallery') {
      var g = { per: Number(b.per) || 0, items: b.items, el: e('div', { class: 'gal' }) };
      g.btns = b.items.map(function (x, i) { return e('button', { 'aria-label': name + ' 사진 ' + (i + 1) + ' 크게 보기', onclick: function () { zoom(b.items, i); } }, dim(pic(x.src, x.alt || name + ' 사진 ' + (i + 1), 1000), x)); });
      g.el.append.apply(g.el, g.btns); gals.push(g); return g.el;
    }
    var id = ytId(b.url); if (!id) return null;
    var v = e('div', { class: 'video' });
    v.append(e('button', { 'aria-label': name + ' 영상 재생', onclick: function () {
      if (opt.preview || win.location.protocol === 'file:' || !/^https?:/.test(location.protocol)) { window.open('https://www.youtube.com/watch?v=' + id, '_blank', 'noopener'); return; }
      v.classList.add('load'); v.replaceChildren(e('iframe', { src: 'https://www.youtube.com/embed/' + id + '?rel=0&autoplay=1', title: name + ' 영상', allow: 'autoplay; encrypted-media; picture-in-picture; fullscreen', referrerpolicy: 'strict-origin-when-cross-origin', allowfullscreen: true }));
    } }, e('img', { src: 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg', alt: '' })));
    return v;
  }
  /* 메뉴에 마우스를 올리면 그 페이지의 첫 이미지를 미리 받아 둔다 */
  var warmed = {};
  function warm(p) { var b = p.blocks[0]; if (opt.preview || warmed[p.id] || !b || !b.src) return; warmed[p.id] = 1; var i = new Image(); i.referrerPolicy = 'no-referrer'; i.src = src(b.src, 1600); }
  function render() {
    var list = data.filter(function (p) { return p.status === 'public'; }), cur = list.find(function (p) { return p.id === route; });
    if (!cur && route !== 'list') { route = 'home'; cur = list.find(function (p) { return p.id === 'home'; }) || list[0]; }
    gals = [];
    var menu = e('ul', { class: 'menu', id: 'menu' }, list.map(function (p) { return e('li', {}, e('button', { text: p.name, 'aria-current': cur === p && 'page', onpointerenter: function () { warm(p); }, ontouchstart: function () { warm(p); }, onclick: function () { go(p.id); } })); }));
    var main = e('main', { class: 'main' });
    if (route === 'list') main.append(e('div', { class: 'covers' }, list.map(function (p) {
      return e('button', { class: p.cover ? '' : 'blank', onclick: function () { go(p.id); } }, p.cover && pic(p.cover, '', 800), p.coverHover && pic(p.coverHover, '', 800, 'over'), e('span', { text: p.name }));
    })));
    else {
      cur.blocks.forEach(function (b, k) { var x = block(b, cur.name, k < 2); if (x) { x.classList.add('gap'); x.style.setProperty('--gap', gapOf(b)); main.append(x); } });
      if (!cur.blocks.length) main.append(e('p', { class: 'empty', text: '아직 등록된 이미지가 없습니다.' }));
    }
    main.append(e('footer', { class: 'foot' }, e('button', { class: 'up', text: '↑  Back to Top', onclick: function () { win.scrollTo({ top: 0, behavior: 'smooth' }); } }),
      e('button', { class: 'adm', text: '관리자', onclick: opt.onAdmin })));
    root.replaceChildren(e('div', { class: 'wrap' },
      e('div', { class: 'side' }, e('button', { class: 'logo', 'aria-label': '사업 목록 보기', onclick: function () { go('list'); } }, e('img', { src: src('assets/logo.png'), alt: 'at play EBS' })),
        e('button', { class: 'burger', text: '≡', 'aria-label': '메뉴 열기', 'aria-expanded': 'false', onclick: function (v) { var o = menu.classList.toggle('open'); v.currentTarget.setAttribute('aria-expanded', o); } }), e('nav', { 'aria-label': '주 메뉴', style: 'display:contents' }, menu)), main));
    gals.forEach(layout);
    if (!opt.preview) document.title = 'at play' + (cur && cur.id !== 'home' ? ' - ' + cur.name : '');
  }
  function go(id) { route = id; render(); win.scrollTo(0, 0); if (opt.onRoute) opt.onRoute(id); }
  win.addEventListener('resize', function () { gals.forEach(layout); });
  return { set: function (d, r) { data = d; if (r) route = r; render(); }, route: function (r) { route = r; render(); win.scrollTo(0, 0); } };
}

/* ───────── 저장소 1: 연습 모드 (이 브라우저에만 저장) ───────── */
var Demo = (function () {
  var st = null, KEY = 'atplay-test';
  function db() { return new Promise(function (ok, no) { var r = indexedDB.open(KEY, 1); r.onupgradeneeded = function () { r.result.createObjectStore('s'); }; r.onsuccess = function () { ok(r.result); }; r.onerror = no; }); }
  async function load() {
    if (st) return st;
    if (!CFG.TRIAL) try { var d = await db(); st = await new Promise(function (ok, no) { var q = d.transaction('s').objectStore('s').get('state'); q.onsuccess = function () { ok(q.result); }; q.onerror = no; }); } catch (e) { /* 저장이 막힌 환경 */ }
    if (!st) st = { password: 'atplay', projects: clone(SEED).map(function (p) { p.version = 1; return p; }), history: [], authors: [], drafts: {}, settings: {} };
    return st;
  }
  async function keep() { if (!CFG.TRIAL) try { var d = await db(); d.transaction('s', 'readwrite').objectStore('s').put(st, 'state'); } catch (e) { /* 새로고침하면 사라짐 */ } }
  function log(author, action, p, note) {
    if (st.authors.indexOf(author) < 0) st.authors.push(author);
    st.history.unshift({ hid: 'h' + Date.now() + Math.random().toString(36).slice(2, 6), at: new Date().toISOString(), author: author, action: action, id: p ? p.id : '', name: p ? p.name : '', note: note || '', version: p ? p.version : '', snapshot: p ? clone(p) : null });
  }
  function admin() { return clone({ projects: st.projects, settings: st.settings || {}, authors: st.authors, drafts: st.drafts, history: st.history.map(function (x) { var y = Object.assign({}, x); y.has = !!x.snapshot; delete y.snapshot; return y; }) }); }
  function put(p, author, action, note) { var i = st.projects.findIndex(function (x) { return x.id === p.id; }); p.updatedAt = new Date().toISOString(); p.updatedBy = author; if (i < 0) st.projects.push(p); else st.projects[i] = p; log(author, action, p, note); }
  var A = {
    login: function (q) { if (q.password !== st.password) return { error: '비밀번호가 맞지 않습니다.' }; return { token: 'demo' }; },
    admin: function () { return admin(); },
    upload: function (q) { return { src: 'data:' + q.mime + ';base64,' + q.data }; },
    save: function (q) {
      var p = clone(q.project), o = st.projects.find(function (x) { return x.id === p.id; });
      if (o && !q.force && o.version !== q.base) return { conflict: { by: o.updatedBy, at: o.updatedAt } };
      delete st.drafts[p.id || 'new'];
      if (!p.id) p.id = 'p' + Date.now().toString(36);
      p.version = o ? o.version + 1 : 1; put(p, q.author, o ? '수정' : '추가', q.note); var r = admin(); r.savedId = p.id; return r;
    },
    status: function (q) { var p = clone(st.projects.find(function (x) { return x.id === q.id; })); p.status = q.status; p.version++; put(p, q.author, { public: '공개', hidden: '숨김', trash: '휴지통으로 이동' }[q.status], q.note); return admin(); },
    order: function (q) { st.projects.sort(function (a, b) { return q.ids.indexOf(a.id) - q.ids.indexOf(b.id); }); log(q.author, '순서 변경', null, q.note); return admin(); },
    draft: function (q) { st.drafts[q.project.id || 'new'] = { project: q.project, at: new Date().toISOString() }; return admin(); },
    dropDraft: function (q) { delete st.drafts[q.id]; return admin(); },
    version: function (q) { return { project: clone(st.history.find(function (x) { return x.hid === q.hid; }).snapshot) }; },
    restore: function (q) { var x = st.history.find(function (y) { return y.hid === q.hid; }), o = st.projects.find(function (y) { return y.id === x.id; }), p = clone(x.snapshot); p.version = o.version + 1; p.status = o.status === 'trash' ? 'hidden' : o.status; put(p, q.author, '되돌리기', q.note); return admin(); },
    setting: function (q) { st.settings = { gem: q.gem }; return admin(); },
    note: function (q) { log(q.author, '소스 수정', null, q.note); return admin(); },
    addAuthor: function (q) { if (st.authors.indexOf(q.name) < 0) st.authors.push(q.name); return admin(); },
    dropAuthor: function (q) { st.authors = st.authors.filter(function (x) { return x !== q.name; }); return admin(); },
    password: function (q) { if (q.old !== st.password) return { error: '지금 비밀번호가 맞지 않습니다.' }; st.password = q.next; return { token: 'demo' }; }
  };
  return { call: async function (a, q) { await load(); var r = A[a](q); if (!/^(login|admin|version|upload)$/.test(a)) await keep(); return r; }, site: async function () { return clone((await load()).projects); } };
})();

/* ───────── 저장소 2: 구글 (Apps Script) ───────── */
var token = '';
try { token = sessionStorage.getItem('atplay-token') || ''; } catch (e) { /* 무시 */ }
function setToken(t) { token = t; try { sessionStorage.setItem('atplay-token', t); } catch (e) { /* 무시 */ } }
async function raw(action, q) {
  if (DEMO) return Demo.call(action, q || {});
  var res;
  try { res = await fetch(CFG.API_URL, { method: 'POST', body: JSON.stringify(Object.assign({ action: action, token: token }, q)) }); }
  catch (e) { throw new Error('구글에 연결하지 못했습니다. 인터넷 연결과 배포 설정(액세스 권한: 모든 사용자)을 확인해 주세요.'); }
  try { return await res.json(); } catch (e) { throw new Error('구글에서 알 수 없는 답이 왔습니다. 배포 주소를 확인해 주세요.'); }
}
var DOING = { login: '비밀번호를 확인하는 중', admin: '자료를 불러오는 중', save: '저장하는 중', status: '저장하는 중', order: '순서를 저장하는 중', draft: '임시저장하는 중', dropDraft: '임시저장을 지우는 중', version: '그때 화면을 불러오는 중', restore: '되돌리는 중', addAuthor: '이름을 등록하는 중', dropAuthor: '이름을 빼는 중', password: '비밀번호를 바꾸는 중', setting: '저장하는 중', note: '기록하는 중' };
var busyEl = null, busyN = 0, lastBtn = null;
document.addEventListener('click', function (v) { lastBtn = v.target.closest && v.target.closest('button'); }, true);
/* 처리하는 동안 화면을 덮어 다시 눌리지 않게 하고, 무엇을 하는지 보여 준다 */
function busy(text) {
  busyN++; var b = lastBtn, open = document.querySelectorAll('dialog[open]');
  if (busyEl) busyEl.remove();
  busyEl = h('div', { class: 'busy' }, h('div', { class: 'busybox', role: 'status' }, h('span', { class: 'ring' }), h('b', { text: text + '…' }), h('small', { text: '' })));
  (open[open.length - 1] || document.body).append(busyEl);
  var me = busyEl, slow = setTimeout(function () { me.querySelector('small').textContent = '구글에서 답을 기다리고 있습니다. 창을 닫지 마세요.'; }, 5000);
  if (b) b.classList.add('wait');
  return function () { clearTimeout(slow); if (b) b.classList.remove('wait'); me.remove(); busyN--; if (busyEl === me) busyEl = null; };
}
document.addEventListener('keydown', function (v) { if (busyN && (v.key === 'Enter' || v.key === ' ' || v.key === 'Escape')) { v.preventDefault(); v.stopPropagation(); } }, true);
async function api(action, q, quiet) {
  var end = DOING[action] && !quiet ? busy(DOING[action]) : null, r;
  try { r = await raw(action, q); } finally { if (end) end(); }
  if (r.error === 'login') { if (!await login('로그인 시간이 끝났습니다. 다시 로그인하면 작업이 이어집니다.')) throw new Error('로그인이 필요합니다.'); return api(action, q); }
  if (r.error) throw new Error(r.error);
  return r;
}
async function loadSite() { if (DEMO) return Demo.site(); var r = await (window.EARLY || fetch(CFG.API_URL + '?action=site').then(function (x) { return x.json(); })); window.EARLY = null; if (!r.projects) throw new Error('자료 없음'); return r.projects; }

/* ───────── 이미지 줄이기·올리기 ───────── */
async function prepare(file, max) {
  var bmp; try { bmp = await createImageBitmap(file); } catch (e) { throw new Error('"' + file.name + '" 은(는) 열 수 없는 파일입니다. JPG나 PNG로 바꿔 주세요.'); }
  var k = Math.min(1, max / bmp.width), W = Math.round(bmp.width * k), H = Math.round(bmp.height * k), out = [], y = 0;
  var n = H > 5000 ? Math.ceil(H / 3000) : 1, part = Math.ceil(H / n); // 아주 긴 이미지는 나눠 올려야 선명하고 빠르다
  while (y < H) {
    var hh = Math.min(part, H - y), c = document.createElement('canvas'); c.width = W; c.height = hh;
    var x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, W, hh); x.imageSmoothingQuality = 'high'; x.drawImage(bmp, 0, -y, W, H);
    out.push({ url: c.toDataURL('image/jpeg', .9), w: W, h: hh }); y += hh;
  }
  return out;
}
async function upload(files, max, single) {
  var out = [];
  files = Array.from(files).filter(function (f) { return /^image\//.test(f.type); }).sort(function (a, b) { return a.name.localeCompare(b.name, 'ko', { numeric: true }); });
  if (!files.length) { toast('이미지 파일을 골라 주세요.'); return out; }
  if (single) files = files.slice(0, 1);
  var end = busy('이미지 올리는 중 0 / ' + files.length), label = busyEl.querySelector('b'), slots = [], next = 0, done = 0;
  async function worker() {
    while (next < files.length) {
      var k = next++, parts = await prepare(files[k], max); slots[k] = [];
      for (var j = 0; j < parts.length; j++) {
        var r = await api('upload', { mime: 'image/jpeg', name: files[k].name.replace(/\.\w+$/, '') + (parts.length > 1 ? '-' + (j + 1) : '') + '.jpg', data: parts[j].url.split(',')[1] });
        if (/^drive:/.test(r.src)) LOCAL[r.src] = parts[j].url;
        var o = { src: r.src, w: parts[j].w, h: parts[j].h, alt: '' }; if (j < parts.length - 1) o.join = true; slots[k].push(o); // join: 긴 이미지를 나눈 조각이라 다음 조각과 붙어야 함
      }
      label.textContent = '이미지 올리는 중 ' + (++done) + ' / ' + files.length + '…';
    }
  }
  try {
    await Promise.all([worker(), worker(), worker()]);
    slots.forEach(function (x) { out = out.concat(x); });
    toast('이미지 ' + files.length + '장을 넣었습니다.');
  } catch (e) { out = []; toast(e.message); } finally { end(); }
  return out;
}

/* ───────── 관리자 화면 ───────── */
var root = document.getElementById('admin'), siteRoot = document.getElementById('site'), DB = null, tab = 'menus', edit = null, dirty = false, lastAuthor = '';
var tt; function toast(t, stay) { document.querySelectorAll('.toast').forEach(function (x) { x.remove(); }); var d = document.querySelector('dialog[open]'); (d || document.body).append(h('div', { class: 'toast', role: 'status', text: t })); clearTimeout(tt); if (!stay) tt = setTimeout(function () { document.querySelectorAll('.toast').forEach(function (x) { x.remove(); }); }, 3500); }
/* 확인 창: ok 가 문자열을 돌려주면 오류로 보여 주고 창을 닫지 않는다 */
function dialog(title, body, okText, ok, extra) {
  return new Promise(function (done) {
    var err = h('p', { class: 'err', role: 'alert' }), res = false, go = h('button', { class: 'b go', text: okText });
    var f = h('form', { onsubmit: async function (v) { v.preventDefault(); go.disabled = true; err.textContent = ''; try { var m = ok ? await ok() : null; if (typeof m === 'string') err.textContent = m; else { res = true; d.close(); } } catch (x) { err.textContent = x.message; } go.disabled = false; } },
      h('h2', { text: title }), body, err, h('div', { class: 'act' }, extra, h('button', { type: 'button', class: 'b', text: '취소', onclick: function () { d.close(); } }), go));
    var d = h('dialog', { class: 'dlg', 'aria-label': title }, f); d.onclose = function () { d.remove(); done(res); };
    document.body.append(d); d.showModal(); var first = d.querySelector('input,select,textarea'); if (first) first.focus();
  });
}
function ask(title, text, okText) { return dialog(title, h('p', { text: text }), okText); }
var FRESH = null;
function login(msg) {
  if (!DEMO) fetch(CFG.API_URL).catch(function () { /* 구글 쪽을 미리 깨워 둔다 */ });
  var i = h('input', { type: 'password', id: 'pw', autocomplete: 'current-password' });
  return dialog('관리자 로그인', [h('p', { class: 'sub', text: msg || '비밀번호를 입력하면 메뉴와 상세페이지를 관리할 수 있습니다.' }), h('label', { for: 'pw', text: '비밀번호' }), i], '들어가기', async function () {
    if (!i.value) return '비밀번호를 입력해 주세요.';
    var end = busy(DOING.login), r; try { r = await raw('login', { password: i.value }); } finally { end(); } if (r.error) { i.select(); return r.error; } setToken(r.token); if (r.data) FRESH = r.data; // 로그인하면서 자료까지 한 번에 받는다
  });
}
/* 지금 작업하는 사람: 로그인하면 한 번 고르고, 저장할 때 자동으로 들어간다 */
try { lastAuthor = sessionStorage.getItem('atplay-who') || ''; } catch (e) { /* 무시 */ }
function setWho(a) { lastAuthor = a; try { sessionStorage.setItem('atplay-who', a); } catch (e) { /* 무시 */ } var b = document.getElementById('who'); if (b) b.textContent = whoText(); }
function whoText() { return lastAuthor ? '작업자: ' + lastAuthor : '작업자 선택'; }
function chooseWho() {
  var nw = h('input', { id: 'whoNew', maxlength: 20, placeholder: '예) 김하늘' }), has = DB.authors.length;
  return dialog('누가 작업하시나요?', [h('p', { class: 'sub', text: '고른 이름이 저장할 때 작성자로 기록됩니다.' }),
    has ? h('div', { class: 'names' }, DB.authors.map(function (a) { return h('button', { type: 'button', class: 'b', text: a, 'aria-pressed': a === lastAuthor ? 'true' : 'false', onclick: function (v) { setWho(a); v.currentTarget.closest('dialog').close(); } }); })) : '',
    h('label', { for: 'whoNew', text: has ? '목록에 없으면 이름을 입력하세요' : '이름을 입력하세요' }), nw], '이 이름으로 시작', async function () {
    var a = nw.value.trim(); if (!a) return has ? '위에서 이름을 고르거나 새 이름을 입력해 주세요.' : '이름을 입력해 주세요.';
    if (DB.authors.indexOf(a) < 0) { var r = await api('addAuthor', { name: a }); DB.authors = r.authors; }
    setWho(a);
  });
}
/* 누가 무엇을 바꿨는지 남기는 창 */
function sign(title, note, okText, act, extra) {
  var NEW = '__new', sel = h('select', { id: 'au' }, h('option', { value: '', text: '이름을 고르세요' }), DB.authors.map(function (a) { return h('option', { value: a, text: a }); }), h('option', { value: NEW, text: '+ 새 이름 추가' }));
  if (lastAuthor && DB.authors.indexOf(lastAuthor) < 0) sel.insertBefore(h('option', { value: lastAuthor, text: lastAuthor }), sel.lastChild);
  sel.value = lastAuthor || (DB.authors.length ? '' : NEW);
  var nw = h('input', { id: 'nw', placeholder: '작성자 이름', maxlength: 20, 'aria-label': '새 작성자 이름' }), ta = h('textarea', { id: 'nt', rows: 3, maxlength: 300 }); ta.value = note || '';
  function sync() { nw.hidden = sel.value !== NEW; } sel.onchange = function () { sync(); if (!nw.hidden) nw.focus(); }; sync(); nw.style.marginTop = '8px';
  return dialog(title, [h('label', { for: 'au', text: '작성자' }), sel, nw, h('label', { for: 'nt', text: '변경 내용' }), ta], okText, async function () {
    var a = sel.value === NEW ? nw.value.trim() : sel.value; if (!a) return '작성자 이름을 입력해 주세요.'; setWho(a); return act(a, ta.value.trim());
  }, extra);
}
function apply(r) { DB = r; remember(); site.set(DB.projects); }
/* 새로고침해도 바로 열리도록 이 탭에 자료를 잠깐 보관하고, 뒤에서 최신으로 바꾼다 */
function remember() { try { if (!DEMO) { sessionStorage.setItem('atplay-db', JSON.stringify(DB)); localStorage.setItem('atplay-site', JSON.stringify(DB.projects.filter(function (p) { return p.status === 'public'; }))); } } catch (e) { /* 무시 */ } }
function recall() { try { return DEMO ? null : JSON.parse(sessionStorage.getItem('atplay-db')); } catch (e) { return null; } }
async function refresh() {
  var was = DB, bar = h('div', { class: 'thin', role: 'status', 'aria-label': '최신 자료 확인 중' }); document.body.append(bar);
  try { var r = await api('admin', null, true); if (DB === was && JSON.stringify(r) !== JSON.stringify(was)) { apply(r); if (!edit && !root.hidden && !document.querySelector('dialog[open]')) draw(); } } catch (e) { toast(e.message); }
  bar.remove();
}

/* PC·휴대폰 크기로 보여 주는 창 */
function frameDialog(label, closed) {
  var mode = 'pc', fr = h('iframe', { title: '미리보기 화면' }), stage = h('div', { class: 'stage' }, fr);
  var bs = [['pc', 'PC'], ['m', '휴대폰']].map(function (x) { return h('button', { class: 'b s', text: x[1], 'aria-pressed': x[0] === mode ? 'true' : 'false', onclick: function (v) { mode = x[0]; bs.forEach(function (b) { b.setAttribute('aria-pressed', b === v.currentTarget ? 'true' : 'false'); }); fit(); } }); });
  function fit() { var w = mode === 'pc' ? 1400 : 390, k = Math.min(1, stage.clientWidth / w), H = stage.clientHeight / k; fr.style.width = w + 'px'; fr.style.height = H + 'px'; fr.style.transform = 'scale(' + k + ') translateX(-50%)'; }
  var d = h('dialog', { class: 'prev', 'aria-label': '미리보기' }, h('header', {}, label, bs, h('button', { class: 'b s', text: '닫기', onclick: function () { d.close(); } })), stage);
  d.onclose = function () { window.removeEventListener('resize', fit); d.remove(); if (closed) closed(); };
  document.body.append(d); d.showModal(); fit(); window.addEventListener('resize', fit);
  return fr;
}
function preview(p, title) {
  var list = clone(DB.projects.filter(function (x) { return x.status === 'public' || (p && x.id === p.id); })), id = 'home';
  if (p) { p = clone(p); p.status = 'public'; p.id = p.id || 'preview-new'; id = p.id; var i = list.findIndex(function (x) { return x.id === p.id; }); if (i < 0) list.push(p); else list[i] = p; }
  var fr = frameDialog(h('span', { text: title || '미리보기 (아직 저장되지 않았습니다)' }));
  var w = fr.contentWindow, dc; try { dc = w.document; dc.open(); } catch (e) { fr.closest('dialog').close(); toast('시험 화면 안에서는 미리보기를 열 수 없습니다.'); return; }
  dc.write('<!DOCTYPE html><html lang="ko"><head><meta name="viewport" content="width=device-width"></head><body><div id="site"></div></body></html>'); dc.close();
  document.querySelectorAll('[data-site]').forEach(function (s) { var c = dc.importNode(s, true); if (s.href) c.href = s.href; dc.head.append(c); });
  var S = Site(w, dc.getElementById('site'), { preview: true, onAdmin: function () { toast('미리보기에서는 관리자 버튼이 동작하지 않습니다.'); } }); S.set(list, id);
  setTimeout(function () { w.dispatchEvent(new w.Event('resize')); }, 300);
}

/* 끌어서 순서 바꾸기 (손잡이로만) */
function sortable(box, sel, move) {
  var from = -1, items = Array.from(box.querySelectorAll(':scope > ' + sel));
  items.forEach(function (x, i) {
    var g = x.querySelector('.grip'); if (!g) return;
    g.onpointerdown = function () { x.draggable = true; }; g.onpointerup = function () { x.draggable = false; };
    x.ondragstart = function (v) { from = i; x.classList.add('drag'); v.dataTransfer.effectAllowed = 'move'; v.dataTransfer.setData('text/plain', 'move'); };
    x.ondragend = function () { x.draggable = false; from = -1; items.forEach(function (y) { y.classList.remove('drag', 'to'); }); };
    x.ondragover = function (v) { if (from < 0) return; v.preventDefault(); items.forEach(function (y) { y.classList.toggle('to', y === x && i !== from); }); };
    x.ondrop = function (v) { if (from < 0) return; v.preventDefault(); v.stopPropagation(); if (i !== from) move(from, i); };
  });
}
function shift(a, f, t) { a.splice(t, 0, a.splice(f, 1)[0]); }
function picker(text, multi, cb, cls) {
  var i = h('input', { type: 'file', accept: 'image/*', multiple: multi, hidden: true, 'data-f': text, onchange: function () { var f = Array.from(i.files); i.value = ''; cb(f); } });
  return [i, h('button', { type: 'button', class: cls || 'b s', text: text, onclick: function () { i.click(); } })];
}

function draw() {
  var tabs = [['menus', '메뉴 관리'], ['history', '히스토리'], ['settings', '설정'], ['dev', '소스 수정'], ['help', '사용법']];
  var y = window.scrollY;
  root.replaceChildren(h('div', { class: 'bar' }, h('strong', { text: 'at play 관리자' }), tabs.map(function (t) { return h('button', { text: t[1], 'aria-current': tab === t[0] && 'page', onclick: async function () { if (await leave()) { tab = t[0]; draw(); window.scrollTo(0, 0); } } }); }),
    h('span', { class: 'sp' }), h('button', { id: 'who', class: 'who', title: '작업자 바꾸기', text: whoText(), onclick: chooseWho }), h('button', { text: '사이트 보기', onclick: async function () { if (await leave()) location.hash = '#/home'; } }), h('button', { text: '로그아웃', onclick: async function () { if (await leave()) { setToken(''); setWho(''); DB = null; try { sessionStorage.removeItem('atplay-db'); } catch (e) { /* 무시 */ } location.hash = '#/home'; } } })),
    DEMO ? h('div', { class: 'demo', text: '연습 모드입니다. 저장한 내용은 지금 쓰는 브라우저에만 남고 실제 사이트는 바뀌지 않습니다.' }) : '',
    h('div', { class: 'pg' }, edit ? editor() : { menus: menus, history: history, settings: settings, dev: devTab, help: help }[tab]()));
  if (edit) wireEditor(); if (!edit && tab === 'menus') wireMenus();
  window.scrollTo(0, y);
}
async function leave() {
  if (!edit) return true;
  if (dirty && !await ask('저장하지 않고 나갈까요?', '지금까지 바꾼 내용이 사라집니다. 나중에 이어서 하려면 취소하고 [임시저장]을 누르세요.', '나가기')) return false;
  edit = null; dirty = false; return true;
}
function live() { return DB.projects.filter(function (p) { return p.status !== 'trash'; }); }
function menus() {
  var tr = DB.projects.filter(function (p) { return p.status === 'trash'; });
  return [h('div', { class: 'hd' }, h('h1', { text: '메뉴 관리' }), h('button', { class: 'b go', id: 'add', text: '+ 새 메뉴 추가', onclick: function () { open(null); } })),
    DB.drafts['new'] ? h('div', { class: 'it', style: 'margin-bottom:9px' }, h('div', { class: 'tx' }, h('b', { text: DB.drafts['new'].project.name || '(이름 없음)' }), h('span', { class: 'tag draft', text: '임시저장' }), h('span', { class: 'sub', text: when(DB.drafts['new'].at) })), h('div', { class: 'act' }, h('button', { class: 'b s go', text: '이어서 작성', onclick: function () { open(null, true); } }), h('button', { class: 'b s red', text: '버리기', onclick: async function () { if (await ask('임시저장을 버릴까요?', '작성 중이던 새 메뉴가 사라집니다.', '버리기')) run(function () { return api('dropDraft', { id: 'new' }); }); } }))) : '',
    h('ul', { class: 'list', id: 'list' }, live().map(function (p, i, all) {
      var home = p.id === 'home';
      return h('li', { class: 'it', 'data-id': p.id }, home ? h('span', { class: 'grip', style: 'visibility:hidden', text: '⠿' }) : h('span', { class: 'grip', title: '끌어서 순서 바꾸기', text: '⠿' }), p.cover ? h('img', { class: 'th', src: src(p.cover, 200), alt: '', referrerpolicy: 'no-referrer' }) : h('span', { class: 'th' }),
        h('div', { class: 'tx' }, h('b', { text: p.name }), h('span', { class: 'tag ' + p.status, text: p.status === 'public' ? '공개' : '숨김' }), DB.drafts[p.id] ? h('span', { class: 'tag draft', text: '임시저장 있음' }) : '', h('span', { class: 'sub', text: p.updatedBy ? p.updatedBy + ' · ' + when(p.updatedAt) : '처음 등록된 자료' })),
        h('div', { class: 'act' },
          !home && h('button', { class: 'b s', text: '↑', 'aria-label': p.name + ' 위로', disabled: i <= 1, onclick: function () { reorder(i, i - 1); } }), !home && h('button', { class: 'b s', text: '↓', 'aria-label': p.name + ' 아래로', disabled: i === all.length - 1, onclick: function () { reorder(i, i + 1); } }),
          h('button', { class: 'b s go', text: '수정하기', onclick: function () { open(p); } }),
          !home && h('button', { class: 'b s', text: p.status === 'public' ? '숨기기' : '공개하기', onclick: function () { status(p, p.status === 'public' ? 'hidden' : 'public'); } }),
          !home && h('button', { class: 'b s red', text: '삭제', onclick: function () { status(p, 'trash'); } })));
    })),
    tr.length ? h('details', { style: 'margin-top:26px' }, h('summary', { text: '휴지통 (' + tr.length + ')' }), h('ul', { class: 'list', style: 'margin-top:10px' }, tr.map(function (p) { return h('li', { class: 'it' }, h('div', { class: 'tx' }, h('b', { text: p.name }), h('span', { class: 'sub', text: p.updatedBy + ' · ' + when(p.updatedAt) })), h('button', { class: 'b s', text: '복구하기', onclick: function () { status(p, 'hidden'); } })); }))) : ''];
}
function wireMenus() { sortable(document.getElementById('list'), '.it', function (f, t) { if (t > 0) reorder(f, t); }); }
async function run(fn, msg) { try { var r = await fn(); apply(r); draw(); if (msg) toast(msg); return r; } catch (e) { toast(e.message); } }
function reorder(f, t) {
  var a = live(), n = a[f].name; shift(a, f, t);
  var ids = a.concat(DB.projects.filter(function (p) { return p.status === 'trash'; })).map(function (p) { return p.id; });
  sign('메뉴 순서 바꾸기', n + ' 메뉴를 ' + (t + 1) + '번째로 이동', '저장', async function (au, note) { apply(await api('order', { ids: ids, author: au, note: note })); draw(); toast('순서를 바꿨습니다.'); });
}
function status(p, s) {
  var T = { public: ['공개하기', p.name + ' 메뉴 공개'], hidden: [p.status === 'trash' ? '휴지통에서 복구 (숨김 상태로)' : '숨기기', p.name + (p.status === 'trash' ? ' 메뉴 복구' : ' 메뉴 숨김')], trash: ['삭제하기', p.name + ' 메뉴 삭제'] }[s];
  sign(T[0], T[1], s === 'trash' ? '휴지통으로 이동' : '저장', async function (au, note) { apply(await api('status', { id: p.id, status: s, author: au, note: note })); draw(); toast(s === 'trash' ? '휴지통으로 옮겼습니다. 언제든 복구할 수 있습니다.' : '저장했습니다.'); });
}

/* ── 편집기 ── */
async function open(p, useDraft) {
  var d = DB.drafts[p ? p.id : 'new'], base = p ? p.version : 0, cur = p ? clone(p) : { id: '', name: '', status: 'public', cover: '', coverHover: '', blocks: [] };
  if (d && (useDraft || await ask('임시저장한 내용이 있습니다', when(d.at) + '에 임시저장한 내용을 이어서 작성할까요?\n취소하면 저장된 내용으로 엽니다.', '이어서 작성'))) { base = d.project.version || base; cur = clone(d.project); }
  edit = { p: cur, old: p ? clone(p) : null, base: base }; dirty = false; draw(); window.scrollTo(0, 0);
}
function touch(redraw) { dirty = true; if (redraw) draw(); }
function editor() {
  var p = edit.p;
  var name = h('input', { id: 'name', value: p.name, maxlength: 40, placeholder: '예) 파주놀이구름', oninput: function () { p.name = name.value; touch(); } });
  function cov(k, t, sub) {
    return h('div', {}, h('label', { text: t }), h('div', { class: 'pick' }, p[k] ? h('img', { class: 'th0', src: src(p[k], 400), alt: '', referrerpolicy: 'no-referrer' }) : h('span', { class: 'th0' }),
      h('div', {}, h('p', { class: 'sub', text: sub }), h('div', { class: 'act', style: 'justify-content:flex-start' }, picker(p[k] ? '이미지 바꾸기' : '이미지 넣기', false, async function (f) { var r = await upload(f, 1000, true); if (r[0]) { p[k] = r[0].src; touch(true); } }), p[k] ? h('button', { class: 'b s red', text: '빼기', onclick: function () { p[k] = ''; touch(true); } }) : ''))));
  }
  var blks = h('div', { class: 'blks', id: 'blks' }, p.blocks.map(blk));
  return [h('div', { class: 'hd' }, h('h1', { text: edit.old ? '메뉴 수정하기' : '새 메뉴 추가' }), h('button', { class: 'b', text: '← 목록으로', onclick: async function () { if (await leave()) { draw(); window.scrollTo(0, 0); } } })),
    h('section', { class: 'card' }, h('h2', { text: '1. 메뉴 이름과 목록 이미지' }), h('label', { for: 'name', text: '메뉴 이름' }), name, h('div', { class: 'covs' }, cov('cover', '목록 이미지', '로고를 누르면 나오는 목록에 쓰입니다. 정사각형 권장'), cov('coverHover', '마우스를 올렸을 때 이미지 (선택)', '비워 두면 목록 이미지만 보입니다.'))),
    h('section', { class: 'card' }, h('h2', { text: '2. 상세페이지' }), h('p', { class: 'sub', text: '위에서 아래로 쌓은 순서대로 보입니다. 왼쪽 손잡이(⠿)를 끌거나 화살표로 순서를 바꾸세요.' }),
      p.blocks.length > 1 ? h('div', { class: 'gapline all' }, h('label', { for: 'gapAll', text: '전체 여백 한 번에 맞추기' }), h('select', { id: 'gapAll', onchange: function (v) { if (v.target.value === '') return; var n = Number(v.target.value); p.blocks.forEach(function (b) { if (!b.join) b.gap = n; }); touch(true); } }, h('option', { value: '', text: '각각 다르게' }), GAPS.map(function (x) { return h('option', { value: x[0], text: x[1] + (x[0] ? ' (' + x[0] + 'px)' : '') }); }))) : '', blks,
      h('div', { class: 'drop', id: 'drop' }, h('div', { text: '여기에 상세 이미지를 끌어다 놓거나 아래에서 고르세요.' }), h('div', { class: 'sub', text: '가로 1575px 권장. 이미지 속 본문 글자는 56px 이상이어야 휴대폰에서 잘 보입니다.' }),
        h('div', { class: 'act' }, picker('+ 상세 이미지', true, addImages, 'b go'), picker('+ 사진 묶음', true, async function (f) { var r = await upload(f, 1600); if (r.length) { p.blocks.push({ type: 'gallery', per: 0, gap: 40, items: r }); touch(true); } }, 'b'), h('button', { class: 'b', text: '+ 유튜브 영상', onclick: function () { p.blocks.push({ type: 'video', gap: 40, url: '' }); touch(true); var a = document.querySelectorAll('#blks .yt'); a[a.length - 1].focus(); } })))),
    h('div', { class: 'foot2' }, h('button', { class: 'b', text: '임시저장', onclick: async function () { try { apply(await api('draft', { project: Object.assign(clone(p), { version: edit.base }) })); dirty = false; toast('임시저장했습니다. 사이트에는 아직 보이지 않습니다.'); } catch (e) { toast(e.message); } } }), h('span', { class: 'sp' }), h('button', { class: 'b', id: 'pv', text: '미리보기', onclick: function () { if (check()) preview(p); } }), h('button', { class: 'b go', id: 'save', text: '저장하기', onclick: function () { save(false); } }))];
}
async function addImages(f) { var r = await upload(f, 1600); if (r.length) { r.forEach(function (x) { edit.p.blocks.push(Object.assign({ type: 'image', gap: x.join ? 0 : 40 }, x)); }); touch(true); } }
function blk(b, i, all) {
  var B = edit.p.blocks, T = { image: '상세 이미지', gallery: '사진 묶음', video: '유튜브 영상' }[b.type], id = 'b' + i;
  var top = h('div', { class: 'top' }, h('b', { text: (i + 1) + '. ' + T + (b.type === 'gallery' ? ' (' + b.items.length + '장)' : '') }),
    b.type === 'image' ? picker('바꾸기', false, async function (f) { var r = await upload(f, 1600, true); if (r.length) { r = r.map(function (x) { return Object.assign({ type: 'image', gap: x.join ? 0 : gapOf(b) }, x); }); r[0].alt = b.alt; B.splice.apply(B, [i, 1].concat(r)); touch(true); } }) : '',
    h('button', { class: 'b s', text: '↑', 'aria-label': (i + 1) + '번 위로', disabled: !i, onclick: function () { shift(B, i, i - 1); touch(true); } }), h('button', { class: 'b s', text: '↓', 'aria-label': (i + 1) + '번 아래로', disabled: i === all.length - 1, onclick: function () { shift(B, i, i + 1); touch(true); } }),
    h('button', { class: 'b s red', text: '빼기', onclick: function () { B.splice(i, 1); touch(true); } }));
  var body = [], pv = '';
  if (b.type === 'image') {
    pv = h('img', { class: 'pv', src: src(b.src, 400), alt: '', referrerpolicy: 'no-referrer' });
    var alt = h('input', { id: id, value: b.alt || '', maxlength: 600, placeholder: '예) 사업 개요: 위치, 규모, 개관일', oninput: function () { b.alt = alt.value; touch(); } });
    body = [h('label', { for: id, text: '이미지 설명 (선택: 검색과 화면낭독기에 쓰입니다)' }), alt,
      h('div', { class: 'act', style: 'justify-content:flex-start;margin-top:10px;align-items:center' }, b.srcMobile ? h('img', { src: src(b.srcMobile, 200), alt: '', style: 'height:46px', referrerpolicy: 'no-referrer' }) : '', picker(b.srcMobile ? '휴대폰용 바꾸기' : '+ 휴대폰용 이미지 따로 넣기 (선택)', false, async function (f) { var r = await upload(f, 1200, true); if (r.length > 1) toast('휴대폰용 이미지는 세로 5000px 이하로 넣어 주세요.'); else if (r[0]) { b.srcMobile = r[0].src; touch(true); } }), b.srcMobile ? h('button', { class: 'b s red', text: '휴대폰용 빼기', onclick: function () { delete b.srcMobile; touch(true); } }) : '')];
  }
  if (b.type === 'gallery') {
    var per = h('select', { id: id, onchange: function () { b.per = Number(per.value); touch(); } }, [[0, '자동으로 맞추기'], [2, '2장'], [3, '3장'], [4, '4장'], [5, '5장']].map(function (x) { return h('option', { value: x[0], text: x[1] }); })); per.value = b.per || 0; per.style.maxWidth = '220px';
    body = [h('div', { class: 'gs' }, b.items.map(function (x, k) { return h('div', {}, h('img', { src: src(x.src, 300), alt: '사진 ' + (k + 1), referrerpolicy: 'no-referrer' }), h('span', {}, h('button', { text: '←', 'aria-label': '사진 ' + (k + 1) + ' 앞으로', onclick: function () { if (k) { shift(b.items, k, k - 1); touch(true); } } }), h('button', { text: '×', 'aria-label': '사진 ' + (k + 1) + ' 빼기', onclick: function () { b.items.splice(k, 1); if (!b.items.length) B.splice(i, 1); touch(true); } }), h('button', { text: '→', 'aria-label': '사진 ' + (k + 1) + ' 뒤로', onclick: function () { if (k < b.items.length - 1) { shift(b.items, k, k + 1); touch(true); } } }))); })),
      h('div', {}, picker('+ 사진 더 넣기', true, async function (f) { var r = await upload(f, 1600); if (r.length) { b.items.push.apply(b.items, r); touch(true); } })), h('label', { for: id, text: '한 줄에 보일 사진 수' }), per];
  }
  if (b.type === 'video') { var u = h('input', { id: id, class: 'yt', value: b.url || '', placeholder: 'https://youtu.be/…', oninput: function () { b.url = u.value.trim(); touch(); } }); body = [h('label', { for: id, text: '유튜브 주소' }), u]; }
  var gp = h('select', { id: 'g' + i, class: 'gp', onchange: function () { b.gap = Number(gp.value); delete b.join; touch(); syncAll(); } }, GAPS.map(function (x) { return h('option', { value: x[0], text: x[1] + (x[0] ? ' (' + x[0] + 'px)' : '') }); })); gp.value = gapOf(b);
  body.push(h('div', { class: 'gapline' }, h('label', { for: 'g' + i, text: '아래 여백' }), gp, b.join ? h('span', { class: 'sub', text: '긴 이미지를 나눈 조각이라 다음 이미지와 붙여 둡니다.' }) : ''));
  return h('div', { class: 'blk' }, h('span', { class: 'grip', title: '끌어서 순서 바꾸기', text: '⠿' }), pv, h('div', { class: 'tx' }, top, body));
}
/* 전체 여백: 모든 블록이 같으면 그 값을, 다르면 '직접 설정'을 보여 준다 */
function syncAll() { var s = document.getElementById('gapAll'); if (!s) return; var v = edit.p.blocks.filter(function (b) { return !b.join; }).map(gapOf); s.value = v.length && v.every(function (x) { return x === v[0]; }) ? v[0] : ''; }
function wireEditor() { syncAll();
  sortable(document.getElementById('blks'), '.blk', function (f, t) { shift(edit.p.blocks, f, t); touch(true); });
  var d = document.getElementById('drop'); d.ondragover = function (v) { v.preventDefault(); d.classList.add('on'); }; d.ondragleave = function () { d.classList.remove('on'); }; d.ondrop = function (v) { v.preventDefault(); d.classList.remove('on'); if (v.dataTransfer.files.length) addImages(v.dataTransfer.files); };
}
function check() {
  var p = edit.p; if (!p.name.trim()) { toast('메뉴 이름을 입력해 주세요.'); document.getElementById('name').focus(); return false; }
  if (p.blocks.some(function (b) { return b.type === 'video' && !ytId(b.url); })) { toast('유튜브 주소를 확인해 주세요. 영상이 필요 없으면 [빼기]를 누르세요.'); return false; }
  return true;
}
function summary(a, b) {
  if (!a) return '새 메뉴 "' + b.name + '" 추가'; var o = [];
  if (a.name !== b.name) o.push('메뉴 이름 변경 (' + a.name + ' → ' + b.name + ')'); if (a.cover !== b.cover || a.coverHover !== b.coverHover) o.push('목록 이미지 변경');
  function srcs(p, t) { var r = []; p.blocks.forEach(function (x) { if (x.type === t) r = r.concat(t === 'gallery' ? x.items.map(function (y) { return y.src; }) : x.src || x.url); }); return r; }
  [['image', '상세 이미지'], ['gallery', '사진'], ['video', '영상']].forEach(function (t) { var x = srcs(a, t[0]), y = srcs(b, t[0]), add = y.filter(function (s) { return x.indexOf(s) < 0; }).length, del = x.filter(function (s) { return y.indexOf(s) < 0; }).length; if (add) o.push(t[1] + ' ' + add + '개 추가'); if (del) o.push(t[1] + ' ' + del + '개 제거'); if (!add && !del && x.join() !== y.join()) o.push(t[1] + ' 순서 변경'); });
  if (a.blocks.length === b.blocks.length && a.blocks.map(gapOf).join() !== b.blocks.map(gapOf).join()) o.push('여백 변경');
  if (!o.length && JSON.stringify(a.blocks) !== JSON.stringify(b.blocks)) o.push('상세페이지 구성·설명 수정'); return o.join(', ');
}
function save() {
  if (!check()) return; var p = edit.p; p.name = p.name.trim();
  sign('저장하기', summary(edit.old, p), '저장하고 사이트에 반영', async function (au, note) {
    var q = { project: p, base: edit.base, author: au, note: note }, r = await api('save', q);
    if (r.conflict) { if (!await ask('다른 사람이 먼저 수정했습니다', r.conflict.by + ' 님이 ' + when(r.conflict.at) + '에 이 메뉴를 저장했습니다.\n지금 내용으로 덮어쓸까요? 이전 내용은 히스토리에 남습니다.', '덮어쓰기')) return '저장하지 않았습니다.'; q.force = true; r = await api('save', q); }
    apply(r); edit = null; dirty = false; tab = 'menus'; draw(); window.scrollTo(0, 0); setTimeout(function () { toast('저장했습니다. 사이트에 반영되었습니다.'); }, 50);
  }, h('button', { type: 'button', class: 'b', text: '미리보기', onclick: function () { preview(p); } }));
}

/* ── 히스토리·설정·사용법 ── */
var filter = '';
function history() {
  var sel = h('select', { 'aria-label': '메뉴별로 보기', style: 'max-width:260px', onchange: function () { filter = sel.value; draw(); } }, h('option', { value: '', text: '모든 메뉴' }), DB.projects.map(function (p) { return h('option', { value: p.id, text: p.name }); })); sel.value = filter;
  var L = DB.history.filter(function (x) { return !filter || x.id === filter; });
  return [h('div', { class: 'hd' }, h('h1', { text: '히스토리' }), sel), L.length ? '' : h('p', { class: 'sub', text: '아직 기록이 없습니다. 메뉴를 추가하거나 수정하면 여기에 남습니다.' }),
    h('ul', { class: 'list' }, L.map(function (x) {
      return h('li', { class: 'hs' }, h('time', { text: when(x.at) }), h('div', { class: 'tx' }, h('b', { text: x.author }), ' · ' + x.action + (x.name ? ' · ' + x.name : ''), h('div', { class: 'sub', text: x.note })),
        x.has ? h('div', { class: 'act' }, h('button', { class: 'b s', text: '이때 화면 보기', onclick: async function () { try { preview((await api('version', { hid: x.hid })).project, x.name + ' · ' + when(x.at) + ' 화면'); } catch (e) { toast(e.message); } } }),
          h('button', { class: 'b s', text: '이 버전으로 되돌리기', onclick: function () { sign('이 버전으로 되돌리기', when(x.at) + ' 버전으로 되돌림', '되돌리기', async function (au, note) { apply(await api('restore', { hid: x.hid, author: au, note: note })); draw(); toast('되돌렸습니다.'); }); } })) : '');
    }))];
}
function settings() {
  var a = h('input', { id: 'na', maxlength: 20, placeholder: '예) 김하늘' }), o = h('input', { id: 'p0', type: 'password', autocomplete: 'current-password' }), n = h('input', { id: 'p1', type: 'password', autocomplete: 'new-password' }), m = h('input', { id: 'p2', type: 'password', autocomplete: 'new-password' });
  return [h('div', { class: 'hd' }, h('h1', { text: '설정' })),
    h('section', { class: 'card' }, h('h2', { text: '작성자 이름' }), h('p', { class: 'sub', text: '로그인할 때 고르는 이름 목록입니다. 새 이름은 로그인할 때 바로 넣을 수 있고, 여기서는 떠난 담당자 이름을 정리하세요. 빼도 지난 기록은 남습니다.' }), h('div', { class: 'chips' }, DB.authors.map(function (x) { return h('span', {}, x, h('button', { text: '×', 'aria-label': x + ' 빼기', onclick: function () { run(function () { return api('dropAuthor', { name: x }); }); } })); })),
      h('form', { onsubmit: function (v) { v.preventDefault(); var t = a.value.trim(); if (t && DB.authors.indexOf(t) < 0) run(function () { return api('addAuthor', { name: t }); }, '이름을 추가했습니다.'); } }, h('label', { for: 'na', text: '새 이름' }), a, h('div', { class: 'act', style: 'margin-top:12px' }, h('button', { class: 'b go', text: '추가' })))),
    h('section', { class: 'card' }, h('h2', { text: '비밀번호 변경' }), h('p', { class: 'sub', text: '담당자가 바뀌면 꼭 바꿔 주세요. 바꾸면 다른 곳의 로그인은 모두 풀립니다.' }),
      h('form', { onsubmit: async function (v) { v.preventDefault(); if (n.value.length < 6) return toast('새 비밀번호는 6자 이상으로 해 주세요.'); if (n.value !== m.value) return toast('새 비밀번호가 서로 다릅니다.'); try { var r = await api('password', { old: o.value, next: n.value }); setToken(r.token); draw(); toast('비밀번호를 바꿨습니다.'); } catch (e) { toast(e.message); } } },
        h('label', { for: 'p0', text: '지금 비밀번호' }), o, h('label', { for: 'p1', text: '새 비밀번호' }), n, h('label', { for: 'p2', text: '새 비밀번호 확인' }), m, h('div', { class: 'act', style: 'margin-top:14px' }, h('button', { class: 'b go', text: '바꾸기' }))))];
}
function help() {
  var film = h('section', { class: 'card' }, h('h2', { text: '영상으로 보기' }), h('p', { style: 'margin:0 0 14px', text: '로그인부터 메뉴 추가, 저장, 되돌리기까지 2분 24초 영상으로 볼 수 있습니다.' }), h('a', { class: 'b go film', style: 'display:inline-block;text-decoration:none', href: 'https://youtu.be/5ZTvvzU8Vjo', target: '_blank', rel: 'noopener', text: '▶ 사용법 영상 보기' }));
  return [h('div', { class: 'hd' }, h('h1', { text: '사용법' })), film].concat([
    ['새 메뉴 추가', '[메뉴 관리] → [+ 새 메뉴 추가]에서 이름과 목록 이미지, 상세 이미지를 넣습니다. [미리보기]로 확인한 뒤 [저장하기]를 누르면 사이트에 나옵니다.'],
    ['상세 이미지 만들기', '가로 1575px로 만들고 본문 글자는 56px 이상을 권장합니다. 세로로 긴 이미지는 자동으로 나눠 올라가며 화면에서는 이어져 보입니다.'],
    ['여백 조절', '이미지와 영상마다 [아래 여백]을 고를 수 있습니다. 모두 같게 하려면 상세페이지 위쪽의 [전체 여백 한 번에 맞추기]를 쓰세요. 이어지는 그림은 [없음]으로 두면 붙어 보입니다.'],
    ['수정·숨기기·삭제', '삭제한 메뉴는 [메뉴 관리] 아래 휴지통에 남아 언제든 복구할 수 있습니다.'],
    ['잘못 저장했을 때', '[히스토리]에서 원하는 시점의 [이 버전으로 되돌리기]를 누르세요.'],
    ['작업자 이름', '로그인하면 먼저 이름을 고릅니다. 목록에 없으면 바로 입력하면 됩니다. 다른 사람이 이어서 작업할 때는 위쪽 [작업자]를 눌러 바꾸세요.'],
    ['담당자가 바뀔 때', '[설정]에서 비밀번호를 바꾸고 떠난 담당자 이름을 빼세요.'],
    ['디자인이나 기능을 바꾸고 싶을 때', '[소스 수정]에서 [개발 도우미 열기]를 누르고 바꾸고 싶은 내용을 말하면 됩니다. 받은 답은 시험해 본 뒤 반영하세요.'],
    ['사진을 올리기 전에', '올린 이미지는 누구나 볼 수 있습니다. 얼굴이 나온 사진은 초상권 동의를 확인해 주세요.']
  ].map(function (x) { return h('section', { class: 'card' }, h('h2', { text: x[0] }), h('p', { style: 'margin:0', text: x[1] })); }));
}


/* ── 소스 수정 (Gemini) : API 를 쓰지 않으므로 요금이 생기지 않는다 ── */
var FILES = { 'site.css': '방문자 화면 디자인', 'app.js': '사이트와 관리자 기능', 'admin.css': '관리자 화면 디자인', 'index.html': '페이지 기본 틀', 'cover.html': '표지(ENTER) 화면' };
var SRC = null, dev = { ask: '', paste: '', out: null, errs: [] };
var GEM_RULES = [
  '너는 "at play" 웹사이트의 개발 도우미다. 상대는 개발을 모르는 담당자이므로 쉬운 한국어로 답한다.',
  '',
  '[사이트 구조]',
  '- GitHub Pages 에 올린 정적 사이트다. 빌드 과정과 외부 라이브러리가 없다. 순수 HTML, CSS, JavaScript 만 쓴다.',
  '- site.css: 방문자 화면 디자인 / app.js: 방문자 화면과 관리자 화면의 모든 기능 / admin.css: 관리자 화면 디자인 / index.html: 기본 틀 / cover.html: 표지',
  '- 메뉴와 상세페이지 내용은 구글 시트에 저장되며 관리자 화면에서 고친다. 내용 수정 요청이면 코드를 바꾸지 말고 관리자 화면에서 하라고 안내한다.',
  '- 저장 서버(구글 Apps Script)의 코드는 atplay-source.txt 에 없다. 서버까지 바꿔야 하는 요청이면 코드를 쓰지 말고 그 사실을 먼저 알린다.',
  '',
  '[지킬 것]',
  '1. 첨부했거나 노트북 소스에 있는 atplay-source.txt 만 기준으로 한다. 예전 대화의 코드는 쓰지 않는다.',
  '2. 요청한 부분만 최소한으로 바꾼다. 로그인, 저장, 히스토리 기능은 요청이 없으면 건드리지 않는다.',
  '3. 새 외부 라이브러리나 외부 서버 주소를 넣지 않는다. 비밀번호나 키를 코드에 쓰지 않는다.',
  '4. PC 와 휴대폰(가로 390px)에서 모두 보이게 한다.',
  '5. 요청이 모호하면 코드를 쓰기 전에 한 가지만 물어본다.',
  '',
  '[답하는 형식] 무엇이 어떻게 바뀌는지 두세 문장으로 설명한 뒤, 바꿀 부분만 아래 형식의 코드 블록 하나에 모두 담는다. 파일 전체를 다시 쓰지 않고, 코드 안에 출처 번호를 넣지 않는다.',
  '파일: site.css',
  '<<<<<<< SEARCH',
  '(지금 소스에서 바꿀 부분을 한 글자도 다르지 않게 그대로 복사)',
  '=======',
  '(새 코드)',
  '>>>>>>> REPLACE',
  '- SEARCH 부분은 파일 안에서 한 번만 나오도록 앞뒤 줄을 충분히 포함한다. "생략" 같은 줄임 표시는 쓰지 않는다.',
  '- 여러 곳을 바꾸면 이 묶음을 이어서 쓰고, 파일이 바뀔 때마다 "파일: 이름" 줄을 다시 쓴다.',
  '',
  '[반영 방법 안내] 코드 블록 다음에 "이제 이렇게 하세요"라는 제목으로 아래 순서를 매번 안내한다. (괄호) 부분은 이번 답의 실제 파일 이름과 코드로 채운다.',
  '1. 먼저 시험하기: 이 답 전체를 복사해 at play 관리자 화면 > 소스 수정 > 2번 칸에 붙여 넣고 [답 확인하기], [시험해 보기]를 누른다.',
  '2. 바꿀 파일 열기: 깃허브에서 docs 폴더의 (파일 이름)을 연다. 주소: https://github.com/' + CFG.REPO + '/edit/main/' + CFG.FOLDER + '/(파일 이름)  부서 공용 깃허브 계정으로 로그인해야 한다.',
  '3. 바꿀 위치 찾기: 편집 칸을 한 번 누르고 Ctrl+F 로 (지금 코드에서 바뀌는 줄)을 찾는다.',
  '4. 바꾸기: 그 줄을 (새 줄)로 바꾼다. 지금 줄과 새 줄을 나란히 보여 주고 어느 글자가 달라지는지 말한다.',
  '   더 쉬운 방법: 관리자 화면 3번의 [새 코드 복사하고 (파일 이름) 열기]를 누른 뒤, 편집 칸에서 Ctrl+A, Ctrl+V 를 하면 줄을 찾지 않아도 된다.',
  '5. 저장하기: 오른쪽 위 초록색 [Commit changes...]를 누르고, 뜨는 창에서 [Commit changes]를 한 번 더 누른다.',
  '6. 확인하기: 1~2분 뒤 사이트를 Ctrl+F5 로 새로고침한다. 이상하면 화면이나 오류 문구를 이 채팅에 알려 달라고 한다.',
  '- 파일이 여러 개면 2~5번을 파일마다 따로 안내한다. 줄 번호는 틀리기 쉬우니 말하지 않는다. 사이트를 직접 수정했다거나 반영했다고 말하지 않는다.'
].join('\n');

async function loadSrc() {
  if (window.SRC_FILES) return (SRC = window.SRC_FILES);
  var o = {}; await Promise.all(Object.keys(FILES).map(async function (f) { var r = await fetch(f, { cache: 'no-store' }); if (r.ok) o[f] = await r.text(); }));
  if (!o['app.js']) throw new Error('소스를 불러오지 못했습니다. 새로고침해 주세요.');
  return (SRC = o);
}
function bundle() { return '아래는 at play 사이트의 현재 소스입니다. (' + when(new Date()) + ' 기준)\n' + Object.keys(SRC).map(function (f) { return '\n\n######## 파일: ' + f + ' (' + FILES[f] + ') ########\n' + SRC[f]; }).join(''); }
function save2(name, text) { var a = h('a', { href: URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' })), download: name }); document.body.append(a); a.click(); a.remove(); }
async function copy(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch (e) { /* 아래 방법으로 다시 */ }
  var t = h('textarea', { style: 'position:fixed;opacity:0' }); t.value = text; document.body.append(t); t.select(); var ok = false; try { ok = document.execCommand('copy'); } catch (e) { /* 무시 */ } t.remove(); return ok;
}
var NOTE_URL = /^https:\/\/(?:notebooklm|notebook)\.google\.com\/|^https:\/\/gemini\.google\.com\/(?:u\/\d+\/)?notebooks?\//;
/* 저장한 주소가 대화 하나를 가리키는지(이어가기), Gem 만 가리키는지 구분한다
   대화: /app/대화번호, /gem/젬번호/대화번호   Gem: /gem/젬번호 */
function gemInfo() {
  var u = (DB.settings && DB.settings.gem) || '';
  if (NOTE_URL.test(u)) return { url: u, note: true, fresh: u };
  var m = u.match(/^(https:\/\/gemini\.google\.com(?:\/u\/\d+)?)\/(app|gem)(?:\/([\w-]+))?(?:\/([\w-]+))?/) || [], isGem = m[2] === 'gem' && !!m[3];
  return { url: u, gem: isGem, chat: isGem ? !!m[4] : m[2] === 'app' && !!m[3], fresh: isGem ? m[1] + '/gem/' + m[3] : 'https://gemini.google.com/app' };
}
function visit(u) { window.open(u, '_blank', 'noopener'); }
function gitUrl(kind, f) { return 'https://github.com/' + CFG.REPO + '/' + kind + '/main/' + CFG.FOLDER + (f ? '/' + f : ''); }

/* Gemini 답에서 바꿀 부분을 찾아 지금 소스에 적용한다 */
function patch(text) {
  var L = text.replace(/\r/g, '').split('\n'), file = '', st = 0, a = [], b = [], out = {}, cnt = {}, errs = [], spots = [];
  function put() {
    if (!SRC[file]) { errs.push('어느 파일인지 알 수 없는 부분이 있습니다' + (file ? ' (' + file + ')' : '') + '.'); return; }
    var cur = out[file] === undefined ? SRC[file].replace(/\r/g, '') : out[file], find = a.join('\n'), rep = b.join('\n'), n = find ? cur.split(find).length - 1 : 0, first = (a.find(function (x) { return x.trim(); }) || '').trim().slice(0, 60);
    if (n === 0 && find.trim()) { // 줄 앞뒤 공백만 다른 경우는 받아 준다
      var C = cur.split('\n'), F = a.map(function (x) { return x.trim(); }), hit = []; for (var i = 0; i + F.length <= C.length; i++) if (F.every(function (x, k) { return C[i + k].trim() === x; })) hit.push(i);
      n = hit.length; if (n === 1) find = C.slice(hit[0], hit[0] + F.length).join('\n');
    }
    if (n !== 1) { errs.push(file + ': "' + first + '" ' + (n ? '부분이 ' + n + '곳에 있어 어디를 바꿀지 알 수 없습니다.' : '부분을 지금 소스에서 찾지 못했습니다.')); return; }
    var at = cur.indexOf(find), x = find.split('\n'), y = rep.split('\n'), org = SRC[file].replace(/\r/g, ''), o = org.indexOf(find), top = 0;
    while (top < x.length && top < y.length && x[top] === y[top]) top++; // 앞뒤로 똑같은 줄은 빼고 실제로 바뀌는 줄만 보여 준다
    while (x.length > top && y.length > top && x[x.length - 1] === y[y.length - 1]) { x.pop(); y.pop(); }
    spots.push({ file: file, line: (o >= 0 ? org.slice(0, o) : cur.slice(0, at)).split('\n').length + top, before: x.slice(top).join('\n'), after: y.slice(top).join('\n') });
    out[file] = cur.slice(0, at) + rep + cur.slice(at + find.length); cnt[file] = (cnt[file] || 0) + 1;
  }
  L.forEach(function (l) {
    var m;
    if (/^\s*<{5,}\s*SEARCH/.test(l)) { st = 1; a = []; b = []; } else if (st === 1 && /^\s*={5,}\s*$/.test(l)) st = 2; else if (st === 2 && /^\s*>{5,}\s*REPLACE/.test(l)) { put(); st = 0; }
    else if (st === 1) a.push(l); else if (st === 2) b.push(l);
    else if ((m = l.match(/파일\W{0,6}((?:site|admin)\.css|app\.js|index\.html|cover\.html)/)) || (m = l.match(/^\W*((?:site|admin)\.css|app\.js|index\.html|cover\.html)\W*$/))) file = m[1];
  });
  if (st) errs.push('답이 중간에 끊겼습니다. 끝까지 복사했는지 확인하거나 Gemini 에게 이어서 써 달라고 하세요.');
  if (!errs.length && !Object.keys(cnt).length) errs.push('바꿀 코드를 찾지 못했습니다. Gemini 의 답 전체를 붙여 넣었는지 확인해 주세요.');
  if (out['app.js']) try { new Function(out['app.js']); } catch (e) { errs.push('app.js 에 문법 오류가 있습니다: ' + e.message); }
  function hosts(s) { return (s.match(/https?:\/\/[\w.-]+/g) || []); }
  var old = hosts(Object.values(SRC).join('\n')), neu = [];
  Object.values(out).forEach(function (s) { hosts(s).forEach(function (x) { if (old.indexOf(x) < 0 && neu.indexOf(x) < 0) neu.push(x); }); });
  return { files: out, cnt: cnt, spots: spots, errs: errs, hosts: neu };
}
/* 바뀐 코드를 격리된 창에서 연습 모드로 실행한다. 실제 자료에는 닿지 않는다 */
function trial(files) {
  var F = Object.assign({}, SRC, files), base = new URL(CFG.ASSETS, location.href).href, page = files['cover.html'] && Object.keys(files).length === 1 ? 'cover.html' : 'index.html', html;
  function js(s) { return '<scr' + 'ipt>' + s.replace(/<\/script/gi, '<\\/script') + '</scr' + 'ipt>'; }
  var spy = js('window.onerror=function(m,f,l){parent.postMessage({atplayError:String(m)},"*")};window.onunhandledrejection=function(e){parent.postMessage({atplayError:String(e.reason&&e.reason.message||e.reason)},"*")};');
  if (page === 'cover.html') html = F[page].replace(/<head>/i, function () { return '<head><base href="' + new URL('.', location.href).href + '">' + spy; });
  else {
    html = F['index.html'].replace(/<link[^>]*site\.css[^>]*>/, function () { return '<style data-site>' + F['site.css'] + '</style>'; }).replace(/<link[^>]*admin\.css[^>]*>/, function () { return '<style>' + F['admin.css'] + '</style>'; })
      .replace(/<script[^>]*config\.js[^>]*><\/script>/, function () { return spy + js('window.INLINE=' + JSON.stringify(window.INLINE || null).replace(/</g, '\\u003c') + ';window.CONFIG=' + JSON.stringify(Object.assign({}, CFG, { API_URL: '', ASSETS: base, TRIAL: true })) + ';'); })
      .replace(/<script[^>]*seed\.js[^>]*><\/script>/, function () { return js('window.SEED=' + JSON.stringify(DB.projects.filter(function (p) { return p.status === 'public'; })).replace(/</g, '\\u003c') + ';'); })
      .replace(/<script[^>]*app\.js[^>]*><\/script>/, function () { return js(F['app.js']); });
  }
  dev.errs = []; var note = h('span', { text: '시험 화면입니다. 여기서 바꾼 것은 저장되지 않습니다. (관리자 비밀번호: atplay)' });
  function heard(v) { if (v.source !== fr.contentWindow || !v.data || !v.data.atplayError) return; dev.errs.push(v.data.atplayError); note.textContent = '오류 발견: ' + v.data.atplayError; }
  window.addEventListener('message', heard);
  var fr = frameDialog(note, function () { window.removeEventListener('message', heard); draw(); }); fr.setAttribute('sandbox', 'allow-scripts allow-forms allow-modals allow-popups'); fr.srcdoc = html;
}
function devTab() {
  if (!SRC) { loadSrc().then(function () { if (tab === 'dev') draw(); }).catch(function (e) { toast(e.message); }); return [h('p', { class: 'sub', text: '소스를 불러오는 중…' })]; }
  var gem = DB.settings && DB.settings.gem, r = dev.out;
  var askBox = h('textarea', { id: 'ask', rows: 5, placeholder: '예) 휴대폰에서 메뉴 글자를 조금 더 크게 해 주세요.\n예) 상세페이지 맨 아래에 이전 사업, 다음 사업으로 가는 버튼을 넣어 주세요.', oninput: function () { dev.ask = askBox.value; } }); askBox.value = dev.ask;
  var pasteBox = h('textarea', { id: 'paste', rows: 7, placeholder: 'Gemini 답 아래의 복사 버튼을 누른 뒤 여기에 붙여 넣으세요.', oninput: function () { dev.paste = pasteBox.value; } }); pasteBox.value = dev.paste;
  var url = h('input', { id: 'gem', value: gem || '', placeholder: 'https://notebook.google.com/notebook/…' });
  var G = gemInfo();
  function prompt(cont) {
    var log = DB.history.filter(function (x) { return x.action === '소스 수정'; }).slice(0, 8).map(function (x) { return '- ' + when(x.at) + ' ' + x.author + ': ' + x.note; });
    return (G.gem ? '' : GEM_RULES + '\n\n---\n\n') + (log.length ? '[지금까지의 소스 수정 기록]\n' + log.join('\n') + '\n\n' : '') + '[요청' + (lastAuthor ? ' - ' + lastAuthor : '') + ']\n' + dev.ask.trim() +
      '\n\n첨부한 atplay-source.txt 가 지금 사이트의 최신 소스입니다. ' + (cont ? '앞에서 나눈 대화는 참고만 하고, 코드는 반드시 이번에 첨부한 소스를 기준으로 고쳐 주세요. ' : '') + '정해진 형식(파일: / SEARCH / REPLACE)으로 답해 주세요. 사이트를 새로 만들거나 실행하지 말고 채팅 답변으로만 답해 주세요.';
  }
  async function send(cont) {
    if (!dev.ask.trim()) { toast('바꾸고 싶은 내용을 먼저 적어 주세요.'); askBox.focus(); return; }
    var ok = await copy(prompt(cont)); save2('atplay-source.txt', bundle()); visit(cont ? G.url : G.fresh);
    toast(ok ? '요청문을 복사했습니다. Gemini 에 붙여 넣고 소스 파일을 첨부하세요.' : '복사가 막혀 있습니다. [요청문 보기]에서 직접 복사하세요.');
  }
  var setup = h('details', { class: 'card' }, h('summary', { text: G.note ? '개발 도우미 노트북 연결됨 (주소 바꾸기)' : gem ? 'Gemini 대화방 연결됨 (주소 바꾸기)' : '개발 도우미 노트북 연결하기' }),
    h('p', { class: 'sub', style: 'margin-top:12px', text: '규칙과 소스를 넣어 둔 노트북의 공유 링크를 저장하면, 어느 구글 계정이든 버튼 하나로 도우미를 열어 각자 채팅할 수 있습니다. 비워 두면 새 Gemini 채팅이 열리고 소스 파일을 직접 첨부해야 합니다.' }),
    h('div', { class: 'act', style: 'justify-content:flex-start' }, h('button', { class: 'b', id: 'rules', text: '도우미 규칙 복사', onclick: async function () { toast(await copy(GEM_RULES) ? '규칙을 복사했습니다. 노트북의 채팅 설정 > 맞춤 칸에 붙여 넣으세요.' : '복사하지 못했습니다.'); } }), h('button', { class: 'b', id: 'srcfile', text: '최신 소스 파일 받기', onclick: function () { save2('atplay-source.txt', bundle()); toast('노트북의 예전 소스를 지우고 이 파일로 바꿔 넣으세요.'); } })),
    h('form', { onsubmit: function (v) { v.preventDefault(); var u = url.value.trim(); if (u && !/^https:\/\/gemini\.google\.com\//.test(u) && !NOTE_URL.test(u)) return toast('Gemini 나 노트북(notebook.google.com)으로 시작하는 주소를 넣어 주세요.'); run(function () { return api('setting', { gem: u }); }, '저장했습니다.'); } }, h('label', { for: 'gem', text: '노트북 공유 링크 (또는 Gemini 대화방 주소)' }), url, h('div', { class: 'act', style: 'margin-top:10px' }, h('button', { class: 'b', text: '주소 저장' }))));
  var res = '';
  if (r) res = h('div', { class: r.errs.length ? 'res bad' : 'res' },
    r.errs.length ? [h('b', { text: '아직 적용할 수 없습니다' }), h('ul', {}, r.errs.map(function (x) { return h('li', { text: x }); })), again(r.errs)]
      : [h('b', { text: '바뀌는 파일: ' + Object.keys(r.cnt).map(function (f) { return f + ' ' + r.cnt[f] + '곳'; }).join(', ') }), r.hosts.length ? h('p', { class: 'err', text: '새 외부 주소가 들어 있습니다: ' + r.hosts.join(', ') + '. 요청한 내용이 아니라면 적용하지 마세요.' }) : '',
        dev.errs.length ? [h('p', { class: 'err', text: '시험 중 오류: ' + dev.errs[0] }), again(dev.errs)] : '', h('div', { class: 'act', style: 'justify-content:flex-start;margin-top:10px' }, h('button', { class: 'b go', id: 'try', text: '시험해 보기', onclick: function () { trial(r.files); } }))]);
  function again(list) { return h('button', { class: 'b s', text: '이 문제를 Gemini 에게 보낼 글로 복사', onclick: async function () { await copy('방금 준 코드를 적용하니 문제가 생겼습니다.\n' + list.map(function (x) { return '- ' + x; }).join('\n') + '\n첨부한 최신 소스를 다시 확인하고, 처음부터 정해진 형식으로 전체 수정안을 다시 써 주세요.'); toast('복사했습니다. Gemini 대화창에 붙여 넣으세요.'); } }); }
  function about() { if (!G.note && dev.ask.trim()) return dev.ask.trim().slice(0, 200); return dev.paste.split(/```|\n\s*파일\s*:|<<<<<<</)[0].replace(/[*#`]/g, '').replace(/\batplay-source\.txt\b/g, '').replace(/\s+/g, ' ').trim().slice(0, 200); }
  /* 파일 하나를 깃허브 어디에 어떻게 넣는지 알려 주는 카드 */
  function applyCard(f, i, all) {
    var sp = r.spots.filter(function (x) { return x.file === f; }), st = h('span', { class: 'sub', role: 'status' });
    return h('div', { class: 'file' }, h('h3', { text: (all.length > 1 ? (i + 1) + '번째 파일: ' : '바꿀 파일: ') + f }),
      h('p', {}, '깃허브 위치: ', h('code', { text: CFG.REPO + ' › ' + CFG.FOLDER + ' › ' + f })),
      sp.map(function (x) { return h('div', { class: 'spot' }, h('b', { text: x.line + '번째 줄' + (x.before ? '' : '에 새로 추가') }), x.before ? [h('span', { class: 'sub', text: '지금' }), h('pre', { class: 'del', text: x.before })] : '', h('span', { class: 'sub', text: x.after ? '바뀐 뒤' : '바뀐 뒤: 이 부분이 지워집니다' }), x.after ? h('pre', { class: 'add', text: x.after }) : ''); }),
      h('ol', {}, h('li', {}, h('button', { class: 'b go', text: '새 코드 복사하고 ' + f + ' 열기', onclick: async function () { var ok = await copy(r.files[f]); if (!ok) save2(f, r.files[f]); visit(gitUrl('edit', f)); toast(ok ? f + ' 새 코드를 복사했습니다.' : '복사가 막혀 파일로 내려받았습니다.'); } }), h('div', { class: 'sub', text: '깃허브에서 이 파일의 편집 화면이 바로 열립니다. 위쪽에 ' + f + ' 라고 보이는지 확인하세요.' })),
        h('li', { text: '코드가 있는 큰 칸을 한 번 누르고, Ctrl+A(전체 선택) → Ctrl+V(붙여넣기)를 합니다. 줄을 찾아 고칠 필요 없이 파일 전체가 새 코드로 바뀝니다.' }),
        h('li', { text: '오른쪽 위 초록색 [Commit changes…]를 누르고, 뜨는 창에서 [Commit changes]를 한 번 더 누릅니다.' }),
        h('li', {}, '1~2분 뒤 ', h('button', { class: 'b s', text: '반영됐는지 확인', onclick: async function () {
          if (window.SRC_FILES) { st.textContent = ' 연습용 파일에서는 확인할 수 없습니다.'; return; }
          st.textContent = ' 확인하는 중…';
          try { var t = await (await fetch(f + '?t=' + Date.now(), { cache: 'no-store' })).text(), n = function (z) { return z.replace(/\r/g, '').trim(); };
            st.textContent = n(t) === n(r.files[f]) ? ' ✓ 반영되었습니다. 사이트를 새로고침(Ctrl+F5)해 보세요.' : n(t) === n(SRC[f]) ? ' 아직 예전 코드입니다. 1~2분 뒤 다시 눌러 주세요.' : ' 붙여 넣은 내용이 새 코드와 다릅니다. 1번부터 다시 해 주세요.'; } catch (e) { st.textContent = ' 확인하지 못했습니다.'; }
        } }), st)));
  }
  return [h('div', { class: 'hd' }, h('h1', { text: '소스 수정 (Gemini)' })), h('p', { class: 'sub', text: '메뉴, 이미지, 문구는 [메뉴 관리]에서 고치면 됩니다. 이 화면은 디자인이나 기능 자체를 바꿀 때만 쓰세요. Gemini 앱을 직접 열어 쓰는 방식이라 API 요금이 생기지 않습니다.' }), setup,
    G.note ? h('section', { class: 'card' }, h('h2', { text: '1. 개발 도우미에게 부탁하기' }), h('p', { class: 'sub', style: 'margin:8px 0 14px', text: '버튼을 누르면 규칙과 소스가 들어 있는 도우미 채팅창이 열립니다. 바꾸고 싶은 내용을 거기에 바로 적으면 됩니다. 구글 계정은 어느 것이든 괜찮습니다.' }),
      h('button', { class: 'b go', id: 'toGem', text: '개발 도우미 열기', onclick: function () { visit(G.url); } }), h('p', { class: 'sub', style: 'margin:16px 0 0', text: '이렇게 물어보세요: "휴대폰에서 메뉴 글자를 조금 더 크게 해 주세요", "상세페이지 맨 아래에 다음 사업으로 가는 버튼을 넣어 주세요"' })) :
    h('section', { class: 'card' }, h('h2', { text: '1. Gemini 에게 부탁하기' }), h('label', { for: 'ask', text: '무엇을 어떻게 바꾸고 싶나요?' }), askBox, h('p', { class: 'sub', style: 'margin:10px 0', text: '버튼을 누르면 규칙이 담긴 요청문이 복사되고, 소스 파일(atplay-source.txt)이 내려받아지고, Gemini 가 열립니다. Gemini 대화창에 요청문을 붙여 넣고(Ctrl+V) 소스 파일을 첨부해 보내세요.' }), G.chat ? h('p', { class: 'sub', style: 'margin:0 0 12px', text: '답이 느려지거나 예전 코드를 섞어 말하면 [새 대화로 묻기]를 쓰고, 새 대화의 주소를 위에 다시 저장하세요. 지금까지의 소스 수정 기록은 요청문에 함께 들어갑니다.' }) : '',
      h('div', { class: 'act', style: 'justify-content:flex-start' }, G.chat ? [h('button', { class: 'b go', id: 'toGem', text: '공용 대화방에서 이어서 묻기', onclick: function () { send(true); } }), h('button', { class: 'b', id: 'toNew', text: '새 대화로 묻기', onclick: function () { send(false); } })] : h('button', { class: 'b go', id: 'toGem', text: '요청문 복사하고 Gemini 열기', onclick: function () { send(false); } }),
        h('button', { class: 'b', text: '요청문 보기', onclick: function () { var t = h('textarea', { rows: 12, readonly: true, 'aria-label': '요청문' }); t.value = prompt(G.chat); dialog('요청문', t, '복사', async function () { await copy(t.value); }); } }))),
    h('section', { class: 'card' }, h('h2', { text: '2. 받은 답을 시험하기' }), h('label', { for: 'paste', text: 'Gemini 의 답 전체' }), pasteBox, h('div', { class: 'act', style: 'justify-content:flex-start;margin-top:10px' }, h('button', { class: 'b', id: 'chk', text: '답 확인하기', onclick: function () { dev.errs = []; dev.out = patch(dev.paste); draw(); } })), res),
    h('section', { class: 'card' }, h('h2', { text: '3. 실제 사이트에 반영하기' }), r && !r.errs.length && !dev.errs.length ? [h('p', { class: 'sub', text: '아래 파일을 위에서부터 하나씩 반영하세요. 부서 공용 깃허브 계정으로 로그인되어 있어야 합니다.' }), Object.keys(r.files).map(applyCard),
        h('div', { class: 'act', style: 'justify-content:flex-start;margin-top:14px' }, G.note ? h('button', { class: 'b', text: '노트북용 새 소스 받기', onclick: function () { var keep = SRC; SRC = Object.assign({}, SRC, r.files); save2('atplay-source.txt', bundle()); SRC = keep; toast('반영한 뒤 노트북의 예전 소스를 지우고 이 파일로 바꿔 넣으세요.'); } }) : '', h('button', { class: 'b', text: '히스토리에 기록 남기기', onclick: function () { sign('소스 수정 기록', '소스 수정 (' + Object.keys(r.files).join(', ') + ')' + (about() ? ': ' + about() : ''), '기록', async function (au, note) { apply(await api('note', { author: au, note: note })); toast('히스토리에 남겼습니다.'); }); } }))]
      : h('p', { class: 'sub', text: '2번에서 답을 확인하고 문제가 없으면 반영 버튼이 나타납니다.' }), h('p', { style: 'margin:16px 0 0' }, '문제가 생겼나요? ', h('button', { class: 'b s', text: '깃허브 변경 기록 열기', onclick: function () { visit(gitUrl('commits')); } }), h('span', { class: 'sub', text: ' 이전 버전의 코드를 다시 붙여 넣으면 되돌릴 수 있습니다.' })))];
}

/* ───────── 시작 ───────── */
var site = Site(window, siteRoot, { onAdmin: function () { location.hash = '#/admin'; }, onRoute: function (r) { if (r !== here()) location.hash = '#/' + r; } });
function here() { return location.hash.replace(/^#\/?/, '') || 'home'; }
async function onHash() {
  var r = here();
  if (r === 'admin') {
    if (!root.hidden) return;
    try { if (!token && !await login()) { location.hash = '#/home'; return; } if (FRESH) { DB = FRESH; FRESH = null; }
      else { DB = recall(); if (DB) refresh(); else DB = await api('admin'); }
      remember(); site.set(DB.projects); } catch (e) { toast(e.message); location.hash = '#/home'; return; }
    root.hidden = false; siteRoot.hidden = true; tab = 'menus'; edit = null; draw(); window.scrollTo(0, 0); document.title = 'at play 관리자'; if (!lastAuthor) chooseWho();
  } else {
    if (edit && dirty && !await leave()) { location.hash = '#/admin'; return; }
    edit = null; dirty = false; root.hidden = true; siteRoot.hidden = false; site.route(r);
  }
}
window.addEventListener('hashchange', onHash);
window.addEventListener('beforeunload', function (e) { if (dirty) { e.preventDefault(); e.returnValue = ''; } });
var cached = null; try { cached = DEMO ? null : JSON.parse(localStorage.getItem('atplay-site')); } catch (e) { /* 무시 */ }
site.set(cached || clone(SEED), here() === 'admin' ? 'home' : here());
loadSite().then(function (d) { if (!DB) { if (JSON.stringify(d) !== JSON.stringify(cached || SEED)) site.set(d, here() === 'admin' ? 'home' : here()); } try { if (!DEMO) localStorage.setItem('atplay-site', JSON.stringify(d)); } catch (e) { /* 무시 */ } }).catch(function () { /* 연결이 안 되면 기본 자료를 그대로 보여 준다 */ });
if (here() === 'admin') onHash();
})();
