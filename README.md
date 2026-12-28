# at play — EBS at play 사업 소개 사이트

EBS at play의 사업 소개 페이지를 정적 사이트(HTML/CSS/JS)로 다시 만든 저장소입니다.
GitHub Pages로 배포되며, **`main` 브랜치의 `/docs` 폴더**가 실제 사이트입니다.

| 구분 | 주소 |
| --- | --- |
| 🌐 라이브 사이트 | https://sooave00.github.io/mytestpage/ |
| 📘 관리·수정 가이드 | [GUIDE.md](GUIDE.md) |
| 🗂 기존 어도비 포트폴리오 | https://ebsatplay.myportfolio.com/at-play |

## 📖 무엇을 고치려면?

**개발자가 아니어도 고칠 수 있도록 만든 안내서가 [`GUIDE.md`](GUIDE.md)에 있습니다.**
새 사업 페이지 추가, 사진·영상·글자 교체, 공용 계정(`ebsatplay@gmail.com`)으로 옮기기, 어도비 페이지 연결 방법이 모두 들어 있습니다.

- 새 사업 페이지(`work06.html`) 추가 → [GUIDE.md 2번](GUIDE.md#2-새로운-사업-페이지work06html-추가하는-방법)
- 기존 글·사진·영상 수정 → [GUIDE.md 3번](GUIDE.md#3-기존-글사진영상-수정하는-방법)
- 공용 계정으로 사이트 통째로 옮기기 → [GUIDE.md 4번](GUIDE.md#4-공용-계정ebsatplaygmailcom으로-사이트-통째로-옮기는-방법)
- 기존 어도비 페이지와 연결 → [GUIDE.md 5번](GUIDE.md#5-기존-어도비-페이지ebsatplaymyportfoliocomat-play와-연결하는-방법)

## 📄 사이트 구성 (`docs/`)

| 파일 | 메뉴 이름 | 내용 |
| --- | --- | --- |
| [docs/index.html](docs/index.html) | at play | 소개 첫 화면 |
| [docs/portfolio.html](docs/portfolio.html) | (로고 클릭) | 커버 카드 모음 |
| [docs/work01.html](docs/work01.html) | 파주놀이구름 | 사진 8장 + 영상 |
| [docs/work02.html](docs/work02.html) | 부산 을숙도들락날락 | 사진 11장 + 영상 |
| [docs/work03.html](docs/work03.html) | 남원 키즈아트랜드 | 사진 13장 + 영상 |
| [docs/work04.html](docs/work04.html) | 번개맨우주센터 | 영상 |
| [docs/work05.html](docs/work05.html) | EBS 연풍길 | 사진 8장 |

- `docs/css/style.css` — 전체 디자인
- `docs/js/main.js` — 사진 크게 보기, 모바일 메뉴, 맨 위로 버튼
- `docs/assets/` — 사진과 로고 (`covers/`는 커버 썸네일)
- `docs/korea-region-analysis/` — 별도 실험 페이지(대한민국 지역 분석). at play 사이트와 무관합니다.
- 저장소 맨 위의 `index.html`, `app.js`, `data.js`, `kosis.js`, `korea-region-analysis/`도 위 실험 페이지의 파일이며, GitHub Pages로 배포되지 않습니다.

## 🚀 배포

- 저장소 **Settings → Pages → Source: Deploy from a branch / Branch: `main` / Folder: `/docs`**
- `main`에 커밋하면 1~2분 뒤 자동으로 사이트에 반영됩니다. 별도의 빌드 과정은 없습니다.
