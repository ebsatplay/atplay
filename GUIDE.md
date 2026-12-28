# at play 사이트 관리 가이드 (GUIDE.md)

> 이 문서는 **개발자가 아닌 담당자**도 at play 사이트를 직접 고칠 수 있도록 만든 안내서입니다.
> "어느 파일을, 어디를, 어떻게 바꾸는지"를 순서대로 적었습니다. 코드는 그대로 복사해서 쓰면 됩니다.

| 구분 | 주소 |
| --- | --- |
| 라이브 사이트 | https://sooave00.github.io/mytestpage/ |
| 저장소(코드 보관소) | https://github.com/sooave00/mytestpage |
| 기존 어도비 포트폴리오 | https://ebsatplay.myportfolio.com/at-play |

---

## 0. 시작하기 전에 꼭 알아 둘 4가지

1. **고치는 곳은 GitHub 웹사이트에서 합니다.** github.com에 로그인 → 저장소 → 파일 클릭 → 오른쪽 위 **연필(Edit)** 아이콘으로 글자를 고치고, 맨 아래 **Commit changes** 버튼을 누르면 저장됩니다.
2. **고치는 곳은 `docs/` 폴더 안뿐입니다.** 저장소 맨 위(루트)에 있는 `index.html`, `app.js`, `data.js`, `kosis.js`, `korea-region-analysis/`는 **'대한민국 지역 분석'이라는 다른 실험 페이지**의 파일이라 at play 사이트와 무관합니다. GitHub Pages 설정도 `main` 브랜치의 **`/docs` 폴더만** 배포하도록 되어 있어서, 위쪽 파일을 고쳐도 at play 사이트에는 아무 변화가 없습니다.
3. **저장(Commit)하면 1~2분 뒤 사이트에 자동으로 반영됩니다.** 따로 "배포" 버튼을 누를 필요가 없습니다.
   (배포 설정: 저장소 **Settings → Pages → Source: Deploy from a branch / Branch: `main` / Folder: `/docs`**)
4. **저장소는 공개(Public) 상태입니다.** Commit하는 순간 누구나 볼 수 있으니, 내부용 자료·비공개 정보는 올리지 마세요. 실수는 커밋 기록(History)으로 되돌릴 수 있습니다(6번 참고).

---

## 1. 사이트 구조 한눈에 보기

### 1-1. 폴더 구조

```text
mytestpage/                     ← 저장소(Repository) 맨 위
├─ README.md                    저장소 소개
├─ GUIDE.md                     이 문서
├─ index.html, app.js, data.js, kosis.js, korea-region-analysis/
│                               ← '대한민국 지역 분석' 실험 페이지 (at play와 무관, 건드리지 않음)
└─ docs/                        ← ◀ 실제로 배포되는 at play 사이트. 고치는 곳은 여기!
   ├─ index.html                at play (첫 화면 · 소개)
   ├─ portfolio.html            커버(썸네일) 그리드 — 로고를 누르면 열림
   ├─ work01.html               파주놀이구름
   ├─ work02.html               부산 을숙도들락날락
   ├─ work03.html               남원 키즈아트랜드
   ├─ work04.html               번개맨우주센터
   ├─ work05.html               EBS 연풍길
   ├─ css/
   │   └─ style.css             전체 디자인(색, 글자 크기, 사이드바, 모바일 메뉴, 사진 크게 보기)
   ├─ js/
   │   └─ main.js               사진 크게 보기(라이트박스), 모바일 메뉴 열기/닫기, 맨 위로 버튼
   ├─ assets/                   모든 사진과 로고
   │   ├─ logo.png, favicon-32.png, apple-touch-icon.png   로고 · 파비콘
   │   ├─ at-play-header.webp, at-play-tail1.webp          at play 페이지 이미지
   │   ├─ work01-header.webp, work01-g01.webp ~ work01-g08.webp, work01-tail3.webp
   │   ├─ work02-…, work03-…, work04-…, work05-…           각 사업 페이지 이미지
   │   └─ covers/                                          portfolio.html 커버 썸네일
   │        └─ atplay-normal.webp, atplay-rollover.webp, work01-normal.webp, …
   └─ korea-region-analysis/    별도 실험 페이지(대한민국 지역 분석) — at play와 무관
```

### 1-2. 각 HTML 파일이 어떤 메뉴인지

사이드바 메뉴 순서(위 → 아래)와 파일이 1:1로 맞습니다.

| 파일 (`docs/` 안) | 사이드바 메뉴 이름 | 브라우저 제목 | 주소 | 페이지 내용 구성 |
| --- | --- | --- | --- | --- |
| `index.html` | **at play** | `at play` | https://sooave00.github.io/mytestpage/ | 대표 배너(`at-play-header.webp`) → 소개 이미지(`at-play-tail1.webp`) → 영상 1개 |
| `portfolio.html` | *(메뉴에 없음 — 왼쪽 위 로고를 누르면 열림)* | `at play - PORTFOLIO` | …/mytestpage/portfolio.html | 커버 카드 6개 (at play + work01~05) |
| `work01.html` | **파주놀이구름** | `at play - 파주놀이구름` | …/mytestpage/work01.html | 대표 이미지 → 사진 8장 → 영상 → 마무리 이미지 |
| `work02.html` | **부산 을숙도들락날락** | `at play - 부산 을숙도들락날락` | …/mytestpage/work02.html | 대표 이미지 → 사진 11장 → 영상 → 마무리 이미지 |
| `work03.html` | **남원 키즈아트랜드** | `at play - 남원 키즈아트랜드` | …/mytestpage/work03.html | 대표 이미지 → 사진 13장(한 줄에 최대 5장) → 영상 → 마무리 이미지 |
| `work04.html` | **번개맨우주센터** | `at play - 번개맨우주센터` | …/mytestpage/work04.html | 대표 이미지 → 영상 → 마무리 이미지 (사진 모음 없음) |
| `work05.html` | **EBS 연풍길** | `at play - EBS 연풍길` | …/mytestpage/work05.html | 대표 이미지 → 사진 8장 → 마무리 이미지 (영상 없음) |

> 💡 모든 페이지는 왼쪽 위 **로고를 누르면 커버 페이지(`portfolio.html`)로** 이동합니다.
> 사이드바에 `portfolio.html` 메뉴는 따로 없습니다.

### 1-3. 한 페이지의 기본 뼈대

모든 HTML 파일이 같은 틀을 씁니다. (아래는 `work01.html`의 뼈대)

```html
<body id="top">
  <div class="site-container">
    <aside class="sidebar">
      <header class="site-header"> … 로고(portfolio.html 링크) + 모바일 ≡ 버튼 … </header>
      <nav class="side-nav" aria-label="주 메뉴">        ← PC용 메뉴
        <ul>
          <li><a href="index.html">at play</a></li>
          <li><a href="work01.html" class="active" aria-current="page">파주놀이구름</a></li>
          … (work02 ~ work05) …
        </ul>
      </nav>
      <div class="mobile-nav" id="mobileNav" aria-hidden="true">
        <button class="mobile-nav-close" …></button>
        <nav aria-label="주 메뉴 (모바일)">              ← 휴대폰용 메뉴 (같은 내용이 한 번 더!)
          <ul>
            … side-nav와 똑같은 메뉴 목록 …
          </ul>
        </nav>
      </div>
    </aside>

    <main>
      <div class="page-content">                        ← 내용(module)들이 차례로 들어감
        … 아래 표의 module들 …
      </div>
      <section class="back-to-top">…</section>          ← 맨 아래 "Back to Top"
    </main>
  </div>
  … lightbox(사진 크게 보기 창) · toTop 버튼 …
  <script src="js/main.js"></script>
</body>
```

**내용 조각(module) 4종류** — 페이지는 이 조각들을 원하는 순서로 쌓아 만듭니다.

| 종류 | 들어 있는 코드 | 쓰임 |
| --- | --- | --- |
| 대표 이미지 | `<figure class="module module--image module--lead">` | 페이지 맨 위 큰 이미지 |
| 사진 모음 | `<div class="module module--grid">` → `<div class="gallery" data-gallery>` → `<button class="gallery-item">` 여러 개 | 사진 격자(줄 맞춤 자동) |
| 영상 | `<div class="module module--video">` → `<div class="video-wrap">` → `<iframe>` | 16:9 영상 |
| 마무리 이미지 | `<figure class="module module--image module--tail">` | 페이지 맨 아래 사업 개요 이미지 |

### 1-4. 제목·소개 글자는 어디서 바꾸나요?

각 HTML 맨 위 `<head>` 안에 있습니다. (예: `work01.html`)

```html
<title>at play - 파주놀이구름</title>
<meta name="description" content="파주놀이구름 — 파주시 어린이 문화공간. …">
<meta property="og:title" content="at play - 파주놀이구름">
<meta property="og:description" content="파주놀이구름 — 파주시 어린이 문화공간. …">
```

- `<title>` : 브라우저 탭에 보이는 제목
- `description` : 검색 결과·공유 시 나오는 소개 문구
- `og:title`, `og:description` : 카카오톡 등으로 링크를 공유했을 때의 미리보기 (title, description과 같은 내용으로 맞춰 두면 됩니다)

---

## 2. 새로운 사업 페이지(`work06.html`) 추가하는 방법

큰 순서: **① 복사해서 `work06.html` 만들기 → ② 사진 올리고 연결하기 → ③ 모든 페이지의 사이드바 메뉴에 추가 → ④ `portfolio.html`에 커버 카드 추가 → ⑤ 커밋하고 확인**

### 1단계 · `work06.html` 만들기 (기존 파일 복사)

1. GitHub에서 `docs/work01.html`을 엽니다. (사진+영상이 다 있는 모양. **사진 없이 영상만** 있는 페이지를 만들 거라면 `work04.html`을 복사하세요.)
2. 오른쪽 위 **연필 아이콘(Edit this file)** → 코드 전체를 선택(`Ctrl/Cmd + A`) → 복사(`Ctrl/Cmd + C`).
3. 저장소로 돌아와 `docs` 폴더에서 **Add file → Create new file** 클릭.
4. 파일 이름 칸에 `work06.html` 입력.
   - ⚠️ `docs` 폴더 **안**에 만들어야 합니다. 화면에 "docs /" 가 앞에 붙어 보이는지 확인하세요. (안쪽에 만들어졌는데 `docs/`가 없으면 이름 칸에 `docs/work06.html`이라고 직접 입력해도 됩니다.)
5. 복사한 내용을 붙여넣고, 아래를 고칩니다.
   - `<head>`의 제목 4곳을 새 사업 이름으로 변경
     ```html
     <title>at play - 새 사업 이름</title>
     <meta name="description" content="새 사업 이름 — 한 줄 소개.">
     <meta property="og:title" content="at play - 새 사업 이름">
     <meta property="og:description" content="새 사업 이름 — 한 줄 소개.">
     ```
   - `main` 안의 내용을 새 사업 자료에 맞게 고칩니다(2단계, 3단계).
   - **강조 표시 옮기기**: 복사한 파일에는 `work01.html`(또는 `work04.html`) 메뉴에 `class="active" aria-current="page"`가 붙어 있습니다. 그 페이지에서만 메뉴가 검게 나오게 하는 표시이므로, **기존 메뉴에서 지우고 새 메뉴(`work06.html`)에 붙입니다.** 이 파일 안에서는 두 곳(`side-nav`와 `mobile-nav`) 모두요.
     ```html
     <li><a href="work06.html" class="active" aria-current="page">새 사업 이름</a></li>
     ```

### 2단계 · 사진 올리고 HTML에 연결하기

1. **사진 올리기**: GitHub `docs/assets` 폴더 → **Add file → Upload files** → 사진 파일들을 끌어다 놓기 → 아래 **Commit changes**.
   - 파일 이름은 기존처럼 영문 소문자·숫자·하이픈으로, 공백이나 한글 없이 지어 주세요.
     예: `work06-header.webp`, `work06-g01.webp`, `work06-g02.webp`, …, `work06-tail.webp`
   - 기존 파일들이 가벼운 `.webp` 형식입니다. 사진을 `.webp`로 바꾸면 페이지가 훨씬 가볍습니다(무료 변환: [squoosh.app](https://squoosh.app) — 사진을 끌어다 놓고 WebP 선택 후 내려받기). `.jpg`·`.png` 그대로 올려도 되지만 그만큼 용량이 커집니다.
   - 대표(header)·마무리(tail) 이미지는 기존처럼 **가로 1575px**, 사진들은 **가로 1920px** 정도로 맞추면 기존 페이지와 느낌이 같습니다.
2. **HTML에서 경로 연결**: 경로는 `docs` 폴더를 기준으로 씁니다.
   `docs/assets/work06-g01.webp` 파일 → `src="assets/work06-g01.webp"`
3. **대표 이미지(맨 위 큰 이미지)** — `width`, `height`에는 **실제 사진의 픽셀 크기**를 적습니다.
   (맥: 사진 우클릭 → 정보 가져오기 / 윈도우: 파일 우클릭 → 속성 → 자세히)
   ```html
   <figure class="module module--image module--lead">
     <button class="zoomable" type="button" aria-label="이미지 크게 보기">
       <img src="assets/work06-header.webp" width="1575" height="2234" alt="새 사업 소개 — 한두 줄 설명">
     </button>
   </figure>
   ```
4. **사진 모음** — 사진 한 장이 `<button class="gallery-item">…</button>` 한 덩어리입니다. 사진이 N장이면 이 덩어리를 N개 붙여 넣습니다.
   ```html
   <div class="module module--grid">
     <div class="gallery" data-gallery aria-label="새 사업 사진 모음">
       <button class="gallery-item" type="button" data-ratio="1.5" style="flex-grow:1.5" aria-label="이미지 크게 보기">
         <img src="assets/work06-g01.webp" width="1920" height="1280" loading="lazy" alt="새 사업 현장 사진 1">
       </button>
       <button class="gallery-item" type="button" data-ratio="1.5" style="flex-grow:1.5" aria-label="이미지 크게 보기">
         <img src="assets/work06-g02.webp" width="1920" height="1280" loading="lazy" alt="새 사업 현장 사진 2">
       </button>
     </div>
   </div>
   ```
   - `width`, `height` = 사진의 실제 픽셀 크기 (예: 1920, 1280)
   - `data-ratio` 와 `style="flex-grow:…"` = **가로 ÷ 세로** 값을 소수점 아래 6자리까지 (예: 1920 ÷ 1280 = `1.5` / 1920 ÷ 1330 = `1.443609` / 1920 ÷ 1080 = `1.777778`). 두 값은 **같은 숫자**를 씁니다. 사진 줄 맞춤에 쓰는 값이라, 틀리면 사진 비율이 살짝 눌리거나 늘어나 보입니다.
   - `alt` = 사진 설명 (화면 낭독기·검색에 쓰임). "새 사업 현장 사진 1, 2, 3…"처럼 순서대로 적으면 됩니다.
   - 사진을 **한 줄에 5장까지만** 보이게 하고 싶으면 `gallery` 줄에 `data-max="5"`를 붙입니다 (예: `work03.html`의 `<div class="gallery" data-gallery data-max="5" …>`). 기본은 화면 폭에 맞춰 자동으로 줄이 바뀝니다.
   - 사진 수가 많지 않으면 사진 모음 블록 자체를 지워도 됩니다 (예: `work04.html`처럼 영상만 있는 구성).
5. **마무리 이미지(사업 개요)** — 대표 이미지와 같은 모양, 클래스만 `module--tail`입니다.
   ```html
   <figure class="module module--image module--tail">
     <button class="zoomable" type="button" aria-label="이미지 크게 보기">
       <img src="assets/work06-tail.webp" width="1575" height="848" alt="새 사업 개요 — 위치·규모·개관일·주요시설 설명">
     </button>
   </figure>
   ```
6. **영상** — 3번(영상 교체)의 유튜브 예시를 그대로 쓰면 됩니다. 영상이 없으면 `module--video` 블록은 빼세요.
7. 맨 아래 **Commit changes** (메시지 예: `Add work06 새 사업 이름`).

### 3단계 · 사이드바 메뉴에 새 메뉴 추가 (⚠️ 가장 자주 빠뜨리는 단계)

새 메뉴는 **모든 페이지에 똑같이** 나와야 합니다. 그래서 `docs` 폴더의 at play HTML 파일 **전부**를 고쳐야 합니다:

`index.html`, `portfolio.html`, `work01.html`, `work02.html`, `work03.html`, `work04.html`, `work05.html`, 새로 만든 `work06.html` — **총 8개 파일**

그리고 **파일마다 메뉴가 두 벌**(PC용 `side-nav` + 휴대폰용 `mobile-nav`) 들어 있으므로, **한 파일에서 두 곳**에 추가합니다.

- **① PC용 메뉴**: `<nav class="side-nav" aria-label="주 메뉴">` 안의 `<ul>` 맨 마지막(`EBS 연풍길` 줄) 바로 아래
  ```html
        <ul>
          <li><a href="index.html">at play</a></li>
          … (work01 ~ work05) …
          <li><a href="work05.html">EBS 연풍길</a></li>
          <li><a href="work06.html">새 사업 이름</a></li>   ← 이 한 줄 추가
        </ul>
  ```
- **② 휴대폰용 메뉴**: `<div class="mobile-nav" id="mobileNav" aria-hidden="true">` 안의 `<ul>` 맨 마지막 줄 바로 아래
  ```html
          <ul>
            <li><a href="index.html">at play</a></li>
            … (work01 ~ work05) …
            <li><a href="work05.html">EBS 연풍길</a></li>
            <li><a href="work06.html">새 사업 이름</a></li>   ← 이 한 줄 추가
          </ul>
  ```
  (들여쓰기 칸 수는 기존 파일에서 조금씩 다르지만 동작에는 상관없습니다. 줄 앞뒤 모양만 맞추면 됩니다.)

- 새로 만든 `work06.html` 안에서는 **두 곳 모두** 이 줄에 `class="active" aria-current="page"`를 붙입니다.
  ```html
  <li><a href="work06.html" class="active" aria-current="page">새 사업 이름</a></li>
  ```
- `portfolio.html`은 사이드바 메뉴에는 자기 자신이 없지만, 다른 페이지와 똑같이 `at play` 메뉴가 있으므로 **`portfolio.html`에도 사이드바 메뉴 두 곳 모두** 새 메뉴를 추가합니다.
- 메뉴 이름(글자)은 `portfolio.html` 커버의 `cover-title`과 똑같이 맞추세요.
- 한 파일에 `side-nav`와 `mobile-nav`가 둘 다 들어 있으니, 한 파일에서 1곳만 고치면 휴대폰에서만(또는 PC에서만) 새 메뉴가 안 보입니다. **파일마다 2곳**을 꼭 확인하세요.

### 4단계 · `portfolio.html`에 커버 카드 1개 추가

1. 커버용 이미지 2장을 `docs/assets/covers/` 폴더에 올립니다.
   - `work06-normal.webp` : 평소에 보이는 커버
   - `work06-rollover.webp` : 마우스를 올렸을 때 바뀌는 커버
   - 두 장 모두 기존과 같이 **정사각형 1080×1080px**. rollover용 이미지를 따로 만들기 어려우면 normal과 같은 이미지를 두 번 올려도 됩니다(마우스를 올려도 그대로 보일 뿐, 오류는 없음).
2. `portfolio.html`을 열고, `<div class="covers">` 안의 마지막 카드(`EBS 연풍길` 카드의 `</a>`) 바로 아래에 아래 덩어리를 붙여넣습니다.
   ```html
        <a class="cover" href="work06.html" aria-label="새 사업 이름">
          <img class="cover-img" src="assets/covers/work06-normal.webp" width="1080" height="1080" loading="lazy" alt="">
          <img class="cover-img rollover" src="assets/covers/work06-rollover.webp" width="1080" height="1080" loading="lazy" alt="">
          <span class="cover-title">새 사업 이름</span>
        </a>
   ```
   - `href="work06.html"` → 커버를 누르면 새 페이지로 이동
   - `aria-label` 과 `cover-title` → 커버 위에 크게 보이는 사업 이름
   - Commit changes.

### 5단계 · 커밋하고 확인

- 1~2분 기다렸다가 https://sooave00.github.io/mytestpage/ 를 새로고침(안 보이면 `Ctrl/Cmd + Shift + R` 강력 새로고침).
- 확인 목록
  - [ ] **어느 페이지에서나** 왼쪽 사이드바 마지막에 새 메뉴가 보인다 (PC 화면 + 휴대폰 메뉴 둘 다)
  - [ ] 새 메뉴를 누르면 `work06.html`이 열리고, 그 페이지에서만 메뉴가 진하게 표시된다
  - [ ] 사진이 깨지지 않고, 크게 보기(클릭)가 된다
  - [ ] 영상이 재생된다
  - [ ] 로고를 눌러 커버 페이지에 새 커버 카드가 보이고, 누르면 새 페이지로 간다
  - [ ] 다른 페이지 왼쪽 메뉴에서도 새 페이지로 이동된다

---

## 3. 기존 글·사진·영상 수정하는 방법

### 3-1. 제목·소개 글자 고치기

1. 해당 HTML을 GitHub에서 열고 연필(Edit).
2. `<head>`의 `<title>`, `description`, `og:title`, `og:description`을 고칩니다. (서로 같은 내용으로 맞추기)
3. 사진 설명(`alt="…"`)도 고치면 검색·화면 낭독기에 반영됩니다.
4. Commit changes.

### 3-2. 사진 교체하기 — 가장 쉬운 방법: **같은 파일 이름으로 덮어쓰기**

1. 새 사진을 기존 사진과 **똑같은 이름**으로 준비합니다 (예: `work01-g03.webp`).
   - 비율(가로:세로)이 기존과 같으면 **HTML은 아무것도 고칠 필요가 없습니다.**
2. GitHub에서 `docs/assets` 폴더 → **Add file → Upload files** → 같은 이름의 새 사진 올리기 → **Commit changes**.
   - 같은 이름의 파일이 이미 있으면 GitHub이 "이미 있는 파일"이라고 알려 주고, 커밋하면 새 파일로 **덮어씌워집니다**.
   - (또는 기존 파일을 열어 오른쪽 위 휴지통 아이콘으로 지우고 새로 올려도 됩니다. 다만 그 사이 사이트에서 사진이 잠깐 깨져 보입니다.)
3. 새 사진의 **비율이 다르면** HTML도 같이 고칩니다. 해당 `<img>`의 `width`, `height`를 새 사진 픽셀 크기로, 사진 모음이면 `data-ratio`와 `style="flex-grow:…"`도 **가로 ÷ 세로** 값으로 바꿉니다.
   - 예: 새 사진이 1920×1080이면 → `width="1920" height="1080"`, `data-ratio="1.777778" style="flex-grow:1.777778"`

### 3-3. 새 이름의 사진으로 바꾸기 / 사진 추가·삭제·순서 바꾸기

- **다른 이름의 사진으로 교체**: `docs/assets`에 새 사진을 올리고, HTML의 `<img src="assets/…">`에서 **파일 이름만** 새 이름으로 바꿉니다. (`width`/`height`/`data-ratio`도 새 사진에 맞게)
- **사진 추가**: 사진 모음(`gallery`) 안에 아래 덩어리를 통째로 복사해 원하는 위치에 붙여넣고 이름·크기를 고칩니다.
  ```html
  <button class="gallery-item" type="button" data-ratio="1.5" style="flex-grow:1.5" aria-label="이미지 크게 보기">
    <img src="assets/work01-g09.webp" width="1920" height="1280" loading="lazy" alt="파주놀이구름 현장 사진 9">
  </button>
  ```
- **사진 빼기**: 그 사진의 `<button class="gallery-item" …> … </button>` **한 덩어리 전체**를 지웁니다. (이미지 파일은 남아 있어도 사이트에는 안 나옵니다.)
- **순서 바꾸기**: `<button class="gallery-item" …> … </button>` 덩어리를 통째로 잘라 원하는 위치에 붙여넣습니다. (페이지 안 사진 순서 = 코드 순서. `alt`의 숫자도 함께 맞춰 주면 좋습니다.)

### 3-4. 영상 교체하기 — 유튜브 영상 넣기 (복붙 예시)

기존 영상은 `<div class="module module--video">` 블록 안의 `<iframe>` 한 줄로 들어 있습니다.

**① 유튜브 영상 ID 확인**
- 유튜브에서 영상 → **공유** → 주소가 `https://youtu.be/ABCDEFG1234` 이면 → 영상 ID는 `ABCDEFG1234`
- 또는 주소가 `https://www.youtube.com/watch?v=ABCDEFG1234` 이면 → `v=` 뒤의 `ABCDEFG1234`

**② HTML에서 `<div class="module module--video">` 블록 전체를 아래처럼 바꿉니다**

```html
      <div class="module module--video">
        <div class="video-wrap">
          <iframe src="https://www.youtube.com/embed/ABCDEFG1234" title="at play - 파주놀이구름 소개 영상" loading="lazy" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
        </div>
      </div>
```

- `ABCDEFG1234` 자리에 영상 ID를 넣습니다. (ID 뒤에 `?si=…` 같은 글자가 붙어 있으면 떼고 ID까지만)
- `title`은 영상 설명으로 바꿔도 되고 그대로 둬도 됩니다.
- 크기는 `css/style.css`의 `.video-wrap`(16:9 비율)이 자동으로 맞춰 주므로 **따로 크기를 적지 않습니다.** 유튜브의 "공유 → 퍼가기(포함)"에서 받은 `<iframe width="560" height="315" …></iframe>` 코드를 그대로 넣어도 CSS가 크기를 덮어써서 괜찮지만, 위 예시처럼 `src="https://www.youtube.com/embed/…"` 형식으로 넣는 것이 깔끔합니다.
- **비공개 영상·연령 제한 영상은 임베드가 안 됩니다.** "공개" 또는 "일부 공개" 영상만 넣으세요.
- 영상이 없던 페이지(`work05.html`)에 영상을 **추가**할 때: 위 블록을 통째로 복사해 원하는 위치(대표 이미지 아래, 사진 모음 위 등)에 붙여넣으면 됩니다.
- 영상을 **빼기**: `<div class="module module--video"> … </div>` 블록을 통째로 지웁니다.
- 참고: 기존에 들어 있는 영상 주소(`https://www-ccv.adobe.io/v1/player/ccv/…`)는 어도비가 제공하는 영상 플레이어 주소입니다. 지금은 그대로 재생되지만 어도비 쪽 사정으로 언제든 재생이 끊길 수 있으니, 새 영상은 유튜브에 올려 쓰시길 권합니다.

### 3-5. 디자인(색·글자 크기 등) 바꾸기

`docs/css/style.css`를 엽니다. 개발자가 아니면 **맨 위 `:root` 안의 색·값** 정도만 만지는 것을 권합니다.

```css
:root {
  --text: #222;      /* 기본 글자색 */
  --muted: #999;     /* 메뉴 글자색(연한 회색) */
  --line: rgba(0, 0, 0, 0.08);
  --bg: #fff;        /* 배경색 */
  --container: 1400px; /* 사이트 최대 너비 */
  --sidebar: 25%;    /* 왼쪽 사이드바 너비 */
}
```

- 그 외 구역은 주석(`/* ---------- lightbox ---------- */` 등)으로 나뉘어 있습니다. 고치기 전에 어떤 구역인지 주석을 먼저 확인하세요.
- `.gallery`의 사진 줄 맞춤은 `js/main.js`의 `TARGET_ROW_HEIGHT = 260;`(사진 한 줄 목표 높이) 값으로 조정합니다.

---

## 4. 공용 계정(`ebsatplay@gmail.com`)으로 사이트 통째로 옮기는 방법

지금 저장소는 `sooave00` 계정 소유입니다. 팀 공용 계정으로 관리하려면 **Fork(복사본 만들기) → GitHub Pages 켜기** 순서로 진행합니다.

> 준비물: `ebsatplay@gmail.com`으로 로그인할 수 있는 GitHub 계정.
> (계정이 없다면 https://github.com/signup 에서 `ebsatplay@gmail.com`으로 무료 가입 → 이메일 인증)

### 1단계 · 공용 계정으로 로그인

- 시크릿 창(또는 다른 브라우저)을 열고 https://github.com/login 에서 **ebsatplay@gmail.com**으로 로그인합니다.
  (지금 `sooave00`로 로그인되어 있다면 먼저 오른쪽 위 프로필 → Log out 후 로그인)

### 2단계 · Fork — 공용 계정으로 복사본 만들기

1. https://github.com/sooave00/mytestpage 를 엽니다.
2. 오른쪽 위 **Fork** 버튼 → **Create a new fork**.
3. 화면에서
   - **Owner** 가 `ebsatplay` 계정으로 되어 있는지 확인
   - **Repository name**: `mytestpage` (그대로)
   - ("Copy the main branch only" 체크가 보이면 **체크된 그대로** 두면 됩니다. 사이트에 필요한 건 `main` 브랜치 하나뿐입니다.)
4. 초록색 **Create fork** 버튼 클릭.
5. 잠시 뒤 `https://github.com/<ebsatplay의 GitHub 아이디>/mytestpage` 로 이동됩니다. ← 이제 이게 공용 계정 저장소입니다.

### 3단계 · Settings → Pages 설정 (`main` / `/docs`)

Fork에는 Pages 설정이 따라오지 않으므로 새 저장소에서 켜 줍니다.

1. 새 저장소의 위쪽 **Settings** 탭 클릭.
2. 왼쪽 메뉴에서 **Pages** 클릭.
3. **Build and deployment** 에서
   - **Source**: `Deploy from a branch` 선택
   - **Branch**: `main` 선택, 옆 칸 폴더는 **`/docs`** 선택
   - **Save** 클릭
4. 1~2분 뒤 같은 화면을 새로고침하면 위쪽에 **"Your site is live at https://<…>.github.io/mytestpage/"** 안내가 뜹니다. 그 주소를 클릭해 엽니다.
   - 주소의 앞부분은 `ebsatplay`의 **GitHub 아이디**입니다 (이메일 주소가 아님). 화면에 나온 주소를 그대로 쓰면 됩니다.

### 4단계 · 확인

- 첫 화면(`at play`)이 열리고, 왼쪽 메뉴 6개와 로고→커버, 사진 크게 보기, 영상 재생이 모두 되는지 확인합니다.
- 이미지와 메뉴 이동은 전부 **상대경로**(`assets/…`, `work01.html`)라서 주소가 바뀌어도 고칠 곳은 없습니다.

### 5단계 · 앞으로는 어디서 고치나요?

- **새 저장소(ebsatplay 계정)**에서 고치고 Commit하면 새 주소에 반영됩니다. (지금 이 문서의 1~3번 방법 그대로)
- Fork는 원본과 **자동으로 동기화되지 않습니다.** 둘 다 쓸 거라면 새 저장소의 **Sync fork → Update branch** 버튼으로 원본의 최신 내용을 가져오거나, 한쪽만 쓰세요.
- 원본 `sooave00/mytestpage`의 예전 주소는 그대로 남아 있습니다. 필요 없으면 원본 저장소를 보관/삭제하면 됩니다(삭제는 되돌릴 수 없으니 신중히).

### 💡 다른 방법 (참고)

| 방법 | 하는 곳 | 결과 |
| --- | --- | --- |
| **Fork** (위 방법) | 원본 저장소의 Fork 버튼 | 원본은 그대로 두고 **복사본**이 생김. 새 주소로 배포. 원본과 따로 관리됨 |
| **소유권 이전(Transfer)** | 원본 저장소 Settings → General → 맨 아래 Danger Zone → Transfer ownership | 저장소 자체를 `ebsatplay` 계정으로 넘김. 주소가 `https://github.com/<ebsatplay 아이디>/mytestpage`로 바뀌고 Pages 설정도 따라감. 단, 넘긴 뒤에는 `sooave00` 계정에서 편집 불가 |
| **협업자 초대** | 원본 저장소 Settings → Collaborators | 저장소 소유는 `sooave00` 그대로, 두 계정 모두 편집 가능. 공용 계정 단독 관리가 목적이면 맞지 않음 |

> ⚠️ GitHub Pages를 무료로 쓰려면 저장소가 **Public**이어야 합니다. Fork는 원본이 Public이라 자동으로 Public입니다.

---

## 5. 기존 어도비 페이지(`ebsatplay.myportfolio.com/at-play`)와 연결하는 방법

기존 어도비 포트폴리오 페이지 주소는 아래와 같습니다.

| 페이지 | 주소 |
| --- | --- |
| 커버 | https://ebsatplay.myportfolio.com/portfolio |
| at play | https://ebsatplay.myportfolio.com/at-play |
| 각 사업 | https://ebsatplay.myportfolio.com/work01 ~ `/work05` |

### 방법 A · 새 창으로 열리는 링크 걸기 (간단·추천)

아무 HTML의 `<div class="page-content">` 안 원하는 위치에 아래 한 줄을 붙여넣습니다. (예: `index.html` 맨 아래)

```html
      <p style="text-align:center; padding:24px 0;">
        <a href="https://ebsatplay.myportfolio.com/at-play" target="_blank" rel="noopener" style="text-decoration:underline;">at play 어도비 원본 페이지 보기 ↗</a>
      </p>
```

- `target="_blank"` → 새 탭에서 열림
- 사이드바 메뉴에 링크를 넣고 싶다면, 새 메뉴 추가(2-3단계)와 같은 방법으로
  `<li><a href="https://ebsatplay.myportfolio.com/at-play" target="_blank" rel="noopener">at play (어도비 원본)</a></li>`
  를 `side-nav`와 `mobile-nav` **두 곳**에 넣으면 됩니다. (`active` 표시는 붙이지 않음)

### 방법 B · 페이지 안에 어도비 페이지를 그대로 띄우기 (iframe)

`<div class="page-content">` 안 원하는 위치에 아래 블록을 붙여넣습니다.

```html
      <div class="module">
        <iframe src="https://ebsatplay.myportfolio.com/at-play" title="at play — Adobe Portfolio 원본 페이지" loading="lazy" style="display:block; width:100%; height:1200px; border:0;"></iframe>
      </div>
```

- 다른 사업을 띄우려면 `src`의 `at-play`를 `work01` ~ `work05`로 바꿉니다.
- `height:1200px`은 띄우는 칸의 높이입니다. 작게/크게 보이게 하려면 숫자만 바꾸세요. (휴대폰에서는 `height:90vh; min-height:600px`처럼 창 높이 기준으로 쓰면 너무 길어지지 않습니다.)
- ⚠️ **영상 자리(`<div class="module module--video">`)에 그대로 넣지 마세요.** 그 틀은 16:9 영상 전용이라 페이지가 납작하게 잘립니다. 위처럼 `module` 블록에 직접 넣어야 합니다.
- 참고: 어도비 페이지 안에 또 로고와 메뉴(사이드바)가 있어서 우리 사이트 메뉴와 겹쳐 보입니다. 깔끔하게 쓰려면 **방법 A**가 낫습니다.
- 2026-12-28 확인 기준으로 어도비 페이지 응답에 iframe 차단 설정(X-Frame-Options, CSP frame-ancestors)은 없어 임베드가 가능해 보였습니다. 다만 Adobe 쪽 설정이 바뀌면 갑자기 빈 칸이 될 수 있으니, 중요한 곳에는 방법 A 링크를 함께 두는 것을 권합니다.
- 아이프레임 안의 어도비 페이지가 바뀌어도 우리 저장소는 고칠 게 없습니다.

### 방법 C · 어도비 페이지의 영상만 가져오기

지금 각 페이지에 들어 있는 영상(어도비 플레이어)은 원래 어도비 페이지의 영상입니다. 같은 방식으로 `<div class="module module--video">` 안의 `src`에 어도비 플레이어 주소를 넣으면 됩니다. 다만 새 영상은 **3-4번의 유튜브 방식**을 권합니다.

---

## 6. 자주 하는 실수 & 되돌리기

### 자주 하는 실수 체크리스트

- [ ] **새 메뉴를 한 곳만 추가함** → 파일마다 `side-nav`(PC)와 `mobile-nav`(휴대폰) **두 곳** 모두에 넣어야 합니다.
- [ ] **한 파일에만 메뉴를 추가함** → `docs`의 at play HTML **8개 파일 전부**에 넣어야, 어느 페이지에서든 새 메뉴가 보입니다.
- [ ] **새 페이지의 `active` 표시를 안 옮김** → 복사한 원래 페이지 메뉴에 `class="active" aria-current="page"`가 남아 있으면 새 페이지에서도 엉뚱한 메뉴가 진하게 나옵니다.
- [ ] **저장소 맨 위 `index.html`을 고침** → 배포되는 건 `docs/index.html`입니다. 폴더를 꼭 확인하세요.
- [ ] **경로의 대소문자·공백** → GitHub Pages는 대소문자를 구분합니다. `Work06-G01.WEBP` ≠ `work06-g01.webp`. 파일 이름은 소문자·숫자·하이픈만 쓰세요.
- [ ] **`data-ratio` / `flex-grow` 안 고침** → 사진 비율이 달라졌는데 안 고치면 사진이 눌려 보입니다. 둘 다 가로÷세로(6자리).
- [ ] **커밋 후 바로 확인해서 "안 바뀌었어요"** → 반영까지 1~2분 걸립니다. `Ctrl/Cmd + Shift + R`로 새로고침.
- [ ] **이미지 파일 이름에 한글·공백·특수문자** → 주소가 깨질 수 있으니 영문 소문자·숫자·하이픈만.

### 잘못 고쳤을 때 되돌리기

1. GitHub에서 그 파일을 열고 → 오른쪽 위 **History** 클릭.
2. 잘못되기 **바로 전** 커밋을 찾아 제목 클릭 → 커밋 화면의 **View file**(또는 파일 이름 옆 `…` 메뉴 → View file)로 그때 파일 내용을 엽니다.
3. 그 내용을 복사해 현재 파일에 붙여넣고 다시 Commit하면 원래대로 돌아갑니다.
4. 사진도 마찬가지로, History에서 예전 파일을 열어 **Download raw file**로 내려받아 다시 Upload하면 됩니다.
5. 잘못된 Commit 자체를 없애야 할 정도면, 되돌릴 내용과 함께 저장소 관리자에게 요청하세요. (커밋을 되돌리는 작업은 기록이 바뀌므로 신중히)

---

## 7. 한 장 요약 (치트시트)

| 하고 싶은 일 | 고치는 파일 |
| --- | --- |
| 사진만 바꾸기 | `docs/assets/`에 **같은 이름으로** 새 사진 올리기 |
| 글자·제목 바꾸기 | 해당 `docs/work0X.html`의 `<head>`와 `alt` |
| 영상 바꾸기 | 해당 `docs/work0X.html`의 `module--video` 블록 |
| 사진 순서·추가·삭제 | 해당 `docs/work0X.html`의 `gallery` 안 `gallery-item` 블록 |
| 새 사업 페이지 추가 | `docs/work06.html` 새로 만들기 + `docs/assets/` 사진 + **모든 HTML의 사이드바(두 곳씩)** + `docs/portfolio.html` 커버 카드 + `docs/assets/covers/` 커버 이미지 2장 |
| 메뉴 순서 바꾸기 | 모든 HTML의 `side-nav`·`mobile-nav` `<li>` 순서 |
| 디자인·색 | `docs/css/style.css` (`:root` 값부터) |
| 공용 계정으로 이전 | 저장소 Fork → Settings → Pages → `main` / `/docs` |
| 어도비 페이지 연결 | 위 5번 (링크 또는 iframe) |
