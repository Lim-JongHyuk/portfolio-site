# 사이트 사용 설명서 (site.md)

이 문서는 **개발 지식 없이도** 사이트의 텍스트와 이미지를 수정/관리하는 방법을 정리한 안내서입니다.
크게 두 가지 방법이 있습니다.

- **방법 A — 파일 직접 수정** : 마크다운(`.md`)과 컴포넌트 파일을 직접 엽니다. (지금 단계에서 가능)
- **방법 B — CMS 화면(`/admin`)** : 웹 폼에서 글쓰기/이미지 업로드. (로컬 테스트 가능, 실제 배포는 아래 참고)

---

## 1. 폴더 구조 한눈에 보기

```
portfolio-site/
├─ app/                       # 페이지 (라우팅)
│  ├─ page.tsx                # Home
│  ├─ about/page.tsx          # About
│  ├─ project/page.tsx        # Project 목록
│  ├─ project/[slug]/page.tsx # Project 상세 (자동)
│  ├─ article/page.tsx        # Article 목록
│  ├─ article/[slug]/page.tsx # Article 상세 (자동)
│  ├─ globals.css             # 전역 스타일
│  └─ icon.svg                # 파비콘(브라우저 탭 아이콘)
│
├─ components/                # 재사용 UI 조각
│  ├─ Sidebar.tsx             # 좌측 메뉴 / 모바일 햄버거
│  ├─ SocialLinks.tsx         # SNS 아이콘 + 링크
│  ├─ ContactSection.tsx      # 홈 하단 Contact 영역
│  └─ ...                     # 그 외 카드/애니메이션 조각
│
├─ content/                   # ★ 여기 글을 추가/수정합니다
│  ├─ project/*.md            # 프로젝트 글 (파일 1개 = 프로젝트 1개)
│  └─ article/*.md            # 아티클 글 (파일 1개 = 글 1개)
│
├─ public/
│  ├─ images/uploads/         # 업로드한 이미지가 저장되는 곳
│  └─ admin/                  # CMS(관리자) 설정
│     ├─ index.html
│     └─ config.yml
│
└─ site.md                    # (이 문서)
```

**기억할 것 딱 하나:** 글은 `content/` 폴더, 이미지는 `public/images/uploads/` 폴더.

---

## 2. 텍스트 수정하기 (어디를 열까?)

| 바꾸고 싶은 것 | 열어야 할 파일 |
|---|---|
| 사이드바 로고 / 이메일 / "Contact us" 문구 | `components/Sidebar.tsx` |
| 사이드바·모바일 메뉴 항목(순서·이름) | `components/Sidebar.tsx` 의 `NAV_ITEMS` 배열 |
| SNS 링크(인스타/브런치/링크드인) | `components/SocialLinks.tsx` 의 `SOCIAL_LINKS` 배열 |
| 홈 큰 제목(타이핑 문구) | `components/TypewriterHeadline.tsx` 의 `LINE_1`, `LINE_2` |
| 홈 디자인 원칙 3개 | `app/page.tsx` 의 `PRINCIPLES` 배열 |
| About 소개 / Tool·Experience·Interest·Do | `app/about/page.tsx` 상단의 각 배열 |
| Contact 섹션 문구 / 뉴스레터 | `components/ContactSection.tsx` |
| 프로젝트 / 아티클 **본문 글** | `content/project/*.md`, `content/article/*.md` |

> 배열이란? `[ ... ]` 안에 항목이 쉼표로 나열된 형태입니다. 기존 항목을 그대로 복사해
> 따옴표 `"..."` 안의 글자만 바꾸면 안전합니다.

---

## 3. 프로젝트(Project) 글 추가/수정

`content/project/` 폴더에 `.md` 파일 하나가 프로젝트 하나입니다.
**파일 이름이 곧 주소(slug)** 입니다. 예: `nimbus.md` → `/project/nimbus`

새 프로젝트를 만들려면 기존 파일(`content/project/nimbus.md`)을 복사해 아래 항목만 고치세요.

```markdown
---
title: "프로젝트 제목"
summary: "목록 카드에 보이는 한 줄 설명"
thumbnail: "/images/uploads/파일이름.jpg"   # 없으면 "" (회색 박스로 표시)
year: "2024"
type: "Product Design"
client: "Client Name"
timeline: "6 weeks"
category: "Website"   # Graphic / Website / Interaction 중 하나 — 목록 페이지 상단 필터 탭 기준
order: 1              # 숫자가 작을수록 홈/목록 상단에 먼저 노출됨 (순서 직접 조정)
intro: >
  상세 페이지 상단에 크게 보이는 소개 문단입니다.
---

## 소제목

본문 내용을 여기에 씁니다. 문단 사이는 한 줄 비우면 됩니다.

![이미지 설명](/images/uploads/본문이미지.jpg)   ← 본문 중간 이미지
```

- `---` 사이 영역을 **머리말(frontmatter)** 이라 부르며, 제목·메타정보를 담습니다.
- `---` 아래가 **본문**이며, 이미지·소제목을 자유롭게 넣을 수 있습니다.
- 저장하면 **목록과 상세 페이지가 자동 생성**됩니다. (코드 수정 불필요)
- `category`는 Project 목록 페이지 상단의 **All / Graphic / Website / Interaction 탭** 필터 기준입니다.
- `order`는 홈 화면과 Project 목록에 노출되는 **순서**입니다. 숫자만 바꾸면 순서가 바뀝니다 (예: 맨 앞에 두고 싶으면 `order: 0`).

---

## 4. 아티클(Article) 글 추가/수정

`content/article/` 폴더 방식은 프로젝트와 동일합니다.

```markdown
---
title: "글 제목"
date: "2026-06-20"      # 최신순 정렬 기준
category: "Design"
excerpt: "목록에 보이는 요약 한 줄"
thumbnail: "/images/uploads/커버.jpg"   # 없으면 "" (회색 박스)
---

본문을 여기에 씁니다.

![설명](/images/uploads/본문이미지.jpg)
```

---

## 5. 이미지 관리 (가장 중요)

이미지는 **`public/images/uploads/`** 폴더에 넣습니다.
글에서 참조할 때는 앞의 `public`을 뺀 경로 **`/images/uploads/파일이름`** 을 씁니다.

예) 파일을 `public/images/uploads/hero.jpg` 에 두면 →
글에서는 `/images/uploads/hero.jpg` 로 불러옵니다.

**방법 A — 직접 넣기**
1. 이미지를 `public/images/uploads/` 폴더에 복사한다.
2. 마크다운의 `thumbnail:` 또는 본문 `![](...)` 에 `/images/uploads/파일이름` 을 적는다.

**방법 B — CMS에서 업로드** (아래 6번)
- 글쓰기 화면에서 이미지 버튼을 눌러 업로드하면 자동으로 위 폴더에 저장되고 경로도 자동으로 채워집니다.

> 팁: 파일 이름은 영문 소문자·숫자·하이픈(`-`)만 쓰는 것이 안전합니다. (한글/공백 지양)

---

## 6. CMS 관리자 화면(`/admin`) 사용법

Decap CMS라는 무료 도구가 연결되어 있어, **웹 폼으로 글쓰기/이미지 업로드**가 가능합니다.

### 로컬(내 컴퓨터)에서 바로 테스트하기 — 배포 없이 가능
터미널 2개를 엽니다.

```bash
# 터미널 1 — CMS 로컬 서버
npx decap-server

# 터미널 2 — 사이트 실행
npm run dev
```

브라우저에서 **http://localhost:3000/admin/** 접속 → 로그인 없이 바로 사용.
여기서 저장하면 `content/` 폴더의 `.md` 파일이 실제로 만들어지거나 수정됩니다.

### 실제 운영(어디서든 접속해 글쓰고 자동 배포)
아래가 갖춰져야 완성됩니다. (지금은 미설정)
1. GitHub 저장소에 코드 올리기
2. Vercel에 연결해 자동 배포
3. 로그인 인증(OAuth) 연결 — Vercel에는 Netlify Identity가 없어 별도 OAuth 연동 필요

즉 **CMS 화면 자체는 로컬에서 지금도 테스트 가능**하고, "어디서든 로그인 → 자동 배포"만 배포 단계에서 추가로 설정하면 됩니다.

---

## 7. 로컬에서 사이트 실행/확인

```bash
npm install     # 처음 한 번만
npm run dev     # 개발 서버 실행 → http://localhost:3000
npm run build   # 배포 전 오류 점검
```

---

## 8. 자주 하는 작업 빠른 참고

- **SNS 링크드인 주소 넣기** → `components/SocialLinks.tsx` 에서 `label: "LinkedIn"` 의 `href: "#"` 를 실제 주소로 교체
- **메뉴 이름/순서 바꾸기** → `components/Sidebar.tsx` 의 `NAV_ITEMS`
- **파비콘(탭 아이콘) 바꾸기** → `app/icon.svg` 교체 (임시로 `JL` 모노그램이 들어가 있음)
- **프로젝트/아티클 삭제** → 해당 `.md` 파일을 지우면 페이지도 사라짐

---

### 요약
- 글 = `content/`, 이미지 = `public/images/uploads/`
- 페이지·목록은 파일만 추가하면 자동 생성
- 텍스트 UI 문구는 위 2번 표에서 파일 찾아 수정
- CMS는 `npx decap-server` + `npm run dev` 로 지금도 테스트 가능
