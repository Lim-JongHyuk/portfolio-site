# 미니멀 포트폴리오 사이트 기획안 (v0.1)

## 1. 목표
- Figma/Framer 호스팅 비용 부담 → **저비용/무료 운영** 가능한 구조로 전환
- 프로젝트·아티클을 **코드 수정 없이** CMS처럼 편하게 업데이트
- 레퍼런스(첨부 이미지)처럼 미니멀하고 타이포 중심의 디자인 유지

## 2. 레퍼런스 분석 요약
- 좌측 **고정 사이드바 내비게이션** (아이콘 + 텍스트), 상단에 "SINCE 2021", 우측 상단 상태 뱃지("UNACCEPTING WORK")
- 홈: 큰 헤드라인 → 작업 철학(원칙) 소개 → 프로젝트 카드 그리드 미리보기
- About: 브랜드/자기소개 텍스트 + 이미지 + 서비스 리스트
- Project: 커브레이션 문구 + 카드 그리드(썸네일, 제목, 한줄 설명)
- Project 상세: 히어로 이미지, 갤러리, 본문 설명, 우측에 Year/Type/Client/Timeline 메타 정보
- Contact: 블랙 배경 섹션(폼 + 주소/전화/이메일 + 이미지), 하단에 뉴스레터 구독 + 사이트맵 푸터

## 3. 정보구조 (IA)

사이드바 메뉴 = **5개** (요청하신 대로)

| 메뉴 | 유형 | 설명 |
|---|---|---|
| Home | 페이지 (`/`) | 히어로, 철학 소개, 프로젝트 프리뷰, **Contact 섹션 포함** |
| About | 페이지 (`/about`) | 소개, 서비스 |
| Project | 페이지 (`/project`) 목록 + `/project/[slug]` 상세 | CMS로 관리 |
| Article | 페이지 (`/article`) 목록 + `/article/[slug]` 상세 | 블로그/글, CMS로 관리 |
| Contact | **별도 페이지 아님** | 클릭 시 Home의 `#contact` 섹션으로 스크롤 이동 (다른 페이지에 있으면 `/#contact`로 이동 후 스크롤) |

## 4. 콘텐츠 관리(CMS) 방식 [확정]

**Git 기반 관리 (Decap CMS + Vercel 자동배포)**로 진행합니다.

- Project, Article 콘텐츠는 저장소 내 마크다운(.md) 파일로 저장 (예: `content/project/luminor.md`)
- `/admin` 경로에 **Decap CMS** 관리자 화면 설치 → 로그인 후 웹 폼으로 글쓰기/이미지 업로드
- 저장 시 GitHub 저장소에 자동 커밋 → Vercel이 감지해 **자동 빌드/배포**
- 별도 CMS 서비스 가입/비용 없음, 코드 직접 수정 없이도 웹 화면에서 콘텐츠 입력 가능
- Project / Article **둘 다** 이 방식으로 관리 (확정)

## 5. 기술 스택 [확정]
- 프레임워크: **Next.js** (정적 생성, SEO 유리)
- 콘텐츠: 마크다운(.md) + Decap CMS 관리자 화면
- 스타일: Tailwind CSS
- 호스팅: **Vercel 무료 티어** (커스텀 도메인 연결 가능, HTTPS 무료)
- 예상 고정비: **0원** (도메인 구매 비용만 연 1~2만원대)

## 6. 페이지별 구성안

### Home
1. Hero (타이틀 + 상태 뱃지)
2. Philosophy / 작업 원칙 3~4개
3. Featured Projects (일부만 미리보기, "View all" → `/project`)
4. **Contact 섹션**(`id="contact"`) — 폼 + 연락처 정보
5. Footer (뉴스레터 구독, 사이트맵)

### About
- 소개 텍스트, 이미지, Service 리스트

### Project
- 목록: 카드 그리드 (썸네일/제목/한줄설명), CMS 연동
- 상세: 히어로 이미지 + 갤러리 + 본문 + 메타(Year/Type/Client/Timeline)

### Article
- 목록: 제목/날짜/카테고리 리스트
- 상세: 본문(리치 텍스트)

## 7. 첨부 이미지 실제 텍스트 (원본 그대로)

> 아래는 캡처 화면에 있던 실제 문구를 그대로 옮긴 것입니다. 새 IA(Home/About/Project/Article/Contact)에 맞게 배치만 조정하면 됩니다.

### 공통 (사이드바)
- 로고: `JONGHYUK LIM`
- 상단 표기: `SINCE 2021`
- 상태 뱃지: `UNACCEPTING WORK`
- 기존 메뉴: `Home / About / Projects / Services / Contact` (※ 기존 사이트 메뉴이며, 새 사이트는 Services 대신 Article)
- EMAIL: `whd1232132@gmail.com`
- 소개 문구: `Have a project in mind? / Book a call today.`
- 링크: `Contact us →`
- 저작권: `Jonghyuk Lim. / All rights reserved.`
- SNS 아이콘: Instagram, LinkedIn, Threads

### Home
- 헤드라인:
  `Design Principles define my work: / Intuitive, Effortless, and Purposeful.`
- 원칙 1 — `직관적 행동 유도성 : Intuitive Affordance`
  > 직관적 어포던스는 사용자가 가능한 행동을 즉시 인식하게 하는 시각적 단서입니다. 설명 없이 상호작용을 유도하여, 학습이 필요 없는 초기 경험을 제공합니다.
- 원칙 2 — `매끄러운 사용성 : Seamless Usability`
  > 매끄러운 사용성은 사용자가 인지적 마찰 없이 얼마나 쉽게 목표를 달성하는지를 측정합니다. 작업을 빠르게 완료하고 스트레스를 최소화하여, 인터페이스가 느껴지지 않는 만족스러운 경험을 만듭니다.
- 원칙 3 — `전략적 효율성 : Strategic Efficiency`
  > 전략적 효율성은 낭비되는 노력과 비용을 최소화하면서 생산성을 극대화합니다. 비즈니스 목표에 부합하는 솔루션을 통해 워크플로우를 최적화하고 측정 가능한 가치를 제공합니다.
- CTA 버튼: `Book a call →`
- 섹션 라벨: `(001)` / `EXPLORE THE STORIES BEHIND OUR WORK`
- 프로젝트 카드 미리보기:
  - `ITCH TRACKER / 가려움추적기` — "Brand identity and website design for a modern lighting company."
  - `OROVIA` — "Packaging and product design for a premium gourmet chocolate brand."
  - (그 외 2개 카드는 이미지 캡션 미확인, 원본 확인 필요)

### About
- 라벨: `ABOUT MODIO`
- 헤드라인: `At Modio, design is more than visuals — it's about creating brands that resonate, inspire, and grow with the people they serve.`
- Service 리스트:
  - `Web/APP design`
  - `Prototyping`
  - `Graphic design`
  - `Art direction`
  - `Development`

### Project (목록)
- 라벨: `A CURATED SELECTION`
- 소개 문구: `Our case studies highlight the process behind each project — from idea to impact. See how we solve challenges and create design that resonates.`
- 카드:
  - `ITCH TRACKER / 가려움추적기` — "Brand identity and website design for a modern lighting company."
  - `OROVIA` — "Packaging and product design for a premium gourmet chocolate brand."

### Project 상세 (예: Itch Tracker)
- 타이틀: `Itch Tracker / 가려움추적기`
- 소개:
  > 피부로 고통받는 사람들의 공통적인 증상은 무엇일까? 바로 가려움이다. 가려운 부위가 발생하면 어떤 증상인지 스트레스를 받고 '왜 갑자기 이렇게 됐는지'와 '어떻게 대처해야 할지'를 모르는 경우가 많다. 가려움추적기(Itch Tracker)는 이들을 대상으로 기록을 통해 그 증상을 완화하도록 돕는 앱이다.
- 본문 소제목: `Crafting a modern identity.`
- 본문:
  > Luminor approached us with the challenge of creating a new identity that reflected their innovative approach to lighting design. We began by studying competitors and identifying opportunities for a visual system that would distinguish Luminor in a crowded market. Our team designed a logo, color palette, and typography that blended modern sophistication with approachable warmth. The result was a brand identity that felt timeless yet forward-looking.
  (※ 이 문단은 Itch Tracker 소개와 내용이 어긋나 보여요 — 다른 프로젝트(Luminor)용 템플릿 텍스트가 남아있는 것 같습니다. 최종 원고 작성 시 확인 필요)
- 메타 정보: `Year 2022 / Type Brand Identity / Client Luminor Lighting Co. / Timeline 8 weeks`

### Contact
- FAQ 항목: `How can I start a project with you?`
- 섹션 라벨: `(006)`
- 헤드라인: `Let's build together.`
- 폼 필드: `Name` (placeholder: Jane Smith) / `Email` (placeholder: jane@framer.com) / `Message` (placeholder: Enter your message)
- 버튼: `Submit →`
- OFFICE: `123 Market Street, Suite 450 / San Francisco, CA 94105`
- PHONE: `+1 (415) 555-2389`
- EMAIL: `hello@modiostudio.com`
- 뉴스레터: `STAY UPDATED` / placeholder `name@email.com` / `Subscribe`
- 사이트맵: `Home / About / Projects / Services / Contact`
- 푸터: `CREATED BY LUNIS. / ALL RIGHTS RESERVED. / (©2025)`

## 8. 확정 요약
- CMS: Decap CMS (Git 기반) + Vercel 자동배포
- Project, Article 둘 다 CMS로 관리
- 프레임워크: Next.js
- 다음 단계: 디자인 시스템(컬러/타이포/컴포넌트) 정의 → 페이지별 와이어프레임 → 개발 시작
