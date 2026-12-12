# Jonghyuk Lim — Portfolio

HTML·CSS·JavaScript로 구성된 정적 포트폴리오입니다. Next.js, React, TypeScript, Tailwind 설치나 빌드가 필요하지 않습니다. 페이지 내용은 각 HTML 파일에 들어 있으며 JavaScript는 메뉴·테마·필터 등 동작만 담당합니다.

## 바로 열기

`index.html`을 브라우저에서 열면 됩니다. 이미지·폰트·스크립트·페이지 링크에 상대 경로를 사용하므로 폴더를 다른 위치로 옮겨도 함께 작동합니다. 일부 브라우저는 로컬 파일의 테마 저장을 제한할 수 있습니다.

로컬 서버를 이용하려면 Node.js 18 이상에서 다음 명령을 실행합니다. `npm install`은 필요하지 않습니다.

```sh
npm run dev
```

주소: http://127.0.0.1:3000

포트 변경: `npm run dev -- --port 3001`

## 폴더 구조

```text
index.html                  홈 / 디자인 원칙 / 프로젝트 목록 / 문의
404.html                    없는 페이지 안내
about/index.html            프로필·경력·자기소개
services/index.html         서비스 소개
project/index.html          유형·업종별 프로젝트 필터
project/<프로젝트>/index.html  프로젝트 상세 11개
project/itch-tracker/2/      부록 2
project/itch-tracker/3/      부록 3
graphic/index.html          그래픽 작업 모음
article/index.html          글 목록
article/<글>/index.html      글 상세
assets/
  css/base.css              공통 레이아웃·간격·타이포그래피 CSS
  css/site.css              폰트·반응형 메뉴·필터·상호작용 스타일
  css/media.css             이미지 배치와 시각 요소
  css/aphoria.css           Aphoria 상세 페이지 전용 스타일
  js/theme.js               페이지 로딩 전 저장된 테마 적용
  js/main.js                메뉴·테마·필터·아코디언·타이핑·문의
  fonts/                    로컬 Pretendard 폰트
  images/projects/          웹사이트에 쓰이는 프로젝트 이미지
scripts/                    의존성 없는 로컬 서버·검증·배포 폴더 생성
docs/                       이전 기획 문서와 전환 내역
reference/
  content/                  이전 Markdown 콘텐츠 원본 (참고용)
  cms/                      이전 관리자 설정·서버 코드 (참고용)
  design-source/            작업 원본 자료 (배포 제외)
dist/                       npm run build로 생성하는 배포본
```

## 수정 방법

- 문구·경력·이미지: 해당 페이지의 `index.html`을 직접 수정합니다.
- 공통 스타일: `assets/css/site.css`에서 수정합니다. `base.css`는 기존 시각 스타일을 보존한 일반 CSS 규칙이며 별도의 생성 과정이 없습니다.
- 기능: `assets/js/main.js`에서 수정합니다. `data-*` 속성이 HTML과 JavaScript를 연결합니다.
- 메뉴·공통 사이드바: HTML마다 포함되어 있습니다. 공통 메뉴 변경 시 21개 HTML에 함께 적용해야 합니다. 브라우저에서 외부 조각을 불러오는 방식은 사용하지 않습니다.
- 새 프로젝트: `project/<이름>/index.html`을 만들고 홈·프로젝트 목록·필요한 경우 그래픽 목록에 카드 링크를 추가합니다. 필터 카드의 `data-category`, `data-industry`도 지정합니다.
- 이미지는 `assets/images/projects/<이름>/`에 저장합니다. 깊은 폴더에서는 `../../assets/...`처럼 현재 HTML 기준의 상대 경로를 사용합니다.
- `reference/content/`는 보존된 원본입니다. 이곳의 Markdown 수정은 HTML에 자동으로 반영되지 않습니다.

## 문의와 관리자 기능

문의 폼은 입력 내용을 `mailto:`로 이메일 앱에 전달합니다. 방문자가 앱에서 직접 보내야 하며 사이트에서 자동 전송하거나 완료로 처리하지 않습니다. 이메일 앱이 없는 경우 표시된 주소로 직접 문의할 수 있습니다.

기존 구독 폼은 전송 서비스가 연결되어 있지 않아 브런치 링크로 교체했습니다.

기존 `/admin`의 Decap CMS와 GitHub OAuth는 서버가 필요한 기능입니다. 새 정적 사이트에는 포함되지 않으며 `reference/cms/`에 참고 자료로 보존했습니다. 관리자 편집이 다시 필요하면 별도 서버/CMS 연동과 HTML 생성 과정을 구축해야 합니다. `.env.local`과 `.vercel/` 등 로컬 환경 설정은 보존되지만 정적 사이트에 사용하거나 배포하지 않습니다.

## 검증과 배포

```sh
npm run check     # 페이지 구조, 내부 링크, 이미지·CSS·폰트 경로 검사
npm run build     # 검증한 정적 파일만 dist/에 복사
npm run preview   # dist/ 배포본 확인 (4173 포트)
```

웹호스팅에는 **dist 폴더의 내용만** 업로드합니다. 원본 자료·환경 파일·개발 스크립트는 제외됩니다. `vercel.json`은 프레임워크 없이 `dist/`를 배포하도록 지정합니다. 이 작업에서는 실제 배포를 실행하지 않았습니다.

`/about/`, `/project/aphoria/` 등의 폴더 주소와 `index.html` 주소를 모두 사용할 수 있습니다. 제공된 로컬 서버는 `/about` 요청을 `/about/`로 이동시키고, 잘못된 주소는 404 상태와 안내 페이지를 반환합니다.
