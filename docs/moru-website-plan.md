# MORU 웹사이트 콘셉트 / 설계 기준

## 사실·가정·목표

사용자 요청: 웹사이트 제작에서 문제 정의와 판단, 디자인과 구현 역량을 보여주는 프로젝트를 추가한다. MORU는 이번 포트폴리오를 위한 가상의 공간 스튜디오이며, 실제 고객·실적·전환율을 표기하지 않는다. 아래 타깃과 사업 목표는 설계 가정이다.

- 사업 목표: 상담 전에 업종·면적·일정·요청 범위를 정리한 문의를 돕는다. 실제 전환 개선 수치는 주장하지 않는다.
- 핵심 타깃: 첫 가게를 준비하며, 공간 업체에 무엇을 물어봐야 할지 모르는 소규모 브랜드 운영자.
- 부차 타깃: 기존 매장의 동선·사용 경험을 바꾸려는 운영자.
- 단 하나의 메시지: 작은 브랜드의 첫 공간을, 운영의 관점에서 함께 설계합니다.
- 포지션 가정: 분위기와 취향을 넘어 동선·운영 조건·협업 범위까지 설명하는 스튜디오.

## 공개 레퍼런스 검토

실제 세 스튜디오를 직접 경쟁자로 단정하지 않는다. 아래는 공식 웹사이트에 공개된 구성의 참고 관찰이며, 미공개 전환율이나 사용성 문제를 추정하지 않는다.

- [COM](https://c-o-m.kr/): 공간 유형 분류와 작업 연도·프로젝트 목록. 참고: 사용자가 자신과 비슷한 맥락의 작업을 찾는 분류.
- [WGNB Architecture](https://wgnb.kr/architecture/): 프로젝트 이름·분야 중심의 아카이브. 참고: 이미지와 이름의 분명한 위계.
- [Studio Unravel](https://www.studiounravel.com/): 프로젝트 목록, 서비스 소개, 별도 연락 채널. 참고: 작업 탐색과 스튜디오 연락의 분리.

검색 수요·고객 인터뷰·사업 범위는 확인되지 않았다. 실제 회사 구축 시 검증할 대상이며, 여기서는 ‘첫 공간’ 방문자의 질문을 가정해 구조를 제안한다.

## 정보 구조

| 영역 | 사용자의 질문 | 역할 | 다음 행동 | 확인할 지표 |
| --- | --- | --- | --- | --- |
| 첫 화면 | 무엇을 누구를 위해 하나? | 대상과 범위를 분명히 함 | 설계 예시 보기 | 작업 영역 진입 |
| 설계 예시 | 우리 같은 공간은 어떻게 다루나? | 제약→판단→동선의 관계 | 설계 노트 열기 | 상세 노트 열람 |
| 협업 범위 | 어디부터 어디까지 맡길 수 있나? | 기획·설계·실행의 경계 설명 | 진행 과정 보기 | 범위 확인 |
| 진행 과정 | 무엇을 준비해야 하나? | 단계와 준비물 제시 | 브리프 작성 | 작성 진입 |
| 질문·브리프 | 정해지지 않아도 시작 가능한가? | ‘미정’을 허용하고 요청 정리 | 초안 생성·복사 | 완료·오류·복사 |

한 페이지 안에서 질문 순서를 따른다. 프로젝트 설계 노트는 네이티브 dialog로 열며 다른 페이지로 맥락을 끊지 않는다. 폼은 프런트엔드 데모로, 연락처·비밀번호를 받지 않고 입력을 서버에 보내지 않는다. 실제 상담 전송 기능은 구현 범위가 아니다.

## 디자인 시스템

공간을 운영해야 하는 첫 창업자에게, 건축 도면처럼 분명한 정보 구조와 따뜻한 공간 사진을 통해 ‘감각과 실무가 함께 있는 스튜디오’를 전달한다.

- 방향: Blueprint / lived space. 강한 산세리프, 정렬된 좌표, 코발트 강조색, 따뜻한 실내 사진. 둥근 카드 반복·유리 효과·자동 슬라이더·스크롤 방해 효과는 제외.
- 원시 토큰: blue #2643C4, ink #202522, paper #F7F7F2, muted #59635C, line #CFD4CB, white #FFFFFF.
- 의미 토큰: canvas→paper, text→ink, secondary→muted, accent/action→blue, surface→white, border→line. 컴포넌트는 의미 토큰 사용.
- 컴포넌트 토큰: button-bg→action, button-fg→white, field-border→secondary, focus→action.
- 글꼴: Pretendard 로컬 폰트, 시스템 산세리프 폴백. 제목 36–82px / 1.13, 소제목 26–40px / 1.4, 본문 15–17px / 1.85, 레이블 11–12px / 1.6.
- 간격: 8px 단위, 컨테이너 1280px, 좌우 24–64px, 섹션 72–112px. 760px 아래에서 2단→1단, 문의 폼은 540px 아래에서 1단.
- 반응형 헤더: 주요 탐색 링크는 작은 화면에서도 줄바꿈해 노출. 햄버거 없이 주요 경로에 접근.
- 버튼: 네이티브 button/link, hover 배경 변경, 44px 이상 높이, 키보드 포커스 표시.
- 입력: label·required·native validation, area min 1 max 1000, 세부 미정 선택지. submit 후 결과로 초점 이동. 복사 실패 시 선택 가능한 본문 제공. 작성 변경 후 이전 결과를 숨겨 오래된 정보를 복사하지 않도록 함.
- 모달: native dialog, 닫기 버튼·Escape·포커스 복원, 스크롤 잠금과 축소 화면의 세로 스크롤.
- FAQ: native details/summary, JavaScript 없이 읽기 가능.
- 사진: 생성형 AI의 가상 공간 이미지임을 명시. hero는 고정 치수, 아래 이미지는 lazy. 실제 시공 포트폴리오처럼 표현하지 않음.
- 모션: 짧은 색 변화만 사용. reduced-motion 지원. JS가 꺼져도 카피와 FAQ를 읽을 수 있고 브리프 기능의 제한을 알림.

## 운영과 검증

정적 HTML/CSS/JS, 외부 런타임이나 폰트 CDN 없이 구현. title·description·단일 H1·이미지 대체텍스트 적용. 디자인 프로세스 문서는 상세 프로젝트 페이지에 연결하고, 실제 전환 성과 대신 확인한 동작과 후속 측정 계획을 기재한다.

실제 서비스 전 확인할 항목: 시공 책임과 협력 범위, 상담 채널과 응답 정책, 공개 가능한 실제 사진, 개인정보 동의와 전송·보관 방식, 도메인·호스팅·SSL·SEO 운영 정책. 데모에서는 해결하지 않은 운영 항목을 성과로 적지 않는다.

삭제 판단: 회사 연혁·수상·고객 로고·무근거 숫자는 가상 회사의 신뢰를 꾸미므로 제외. 후기 대신 설계 판단의 구체성을 사용. 예산 자동 견적은 가정값으로 가격을 오해할 수 있어 제외.

검증 기준: 320·390·768·1440px 가로 넘침 없음, 이미지 정상, 상세 모달 키보드 조작·초점 복원, 폼 유효성·결과 생성·수정 후 상태 초기화, 안전한 텍스트 출력, 필터와 내부 링크, JavaScript 문법 검사와 정적 빌드.

## 이미지 제작 기록

내장 image_gen 도구로 가상의 베이커리 공간 사진을 생성했습니다. 저장 경로는 assets/images/projects/moru/interior.webp이며 실제 시공 사진이 아닙니다. 데스크톱·모바일 썸네일은 구현한 사이트를 브라우저에서 촬영해 각각 desktop.webp, mobile.webp로 저장했습니다.

### 공간 사진 프롬프트

Photorealistic architectural interior photograph of a fictional small independent neighborhood bakery in Seoul, designed as a thoughtful compact retail space. Wide landscape 3:2 composition. A long warm brushed stainless steel and light oak service counter on the right, low waist-height bread display with sparse real baked goods, a subtly separated pickup shelf near the entrance, warm terracotta floor tiles, cream plaster walls, one sculptural deep cobalt-blue doorway at the rear, natural oak stools at the left window, hanging simple brushed metal lighting. Clear circulation space down the middle, coherent cabinetry, plausible joinery and material transitions, a small scale human neighborhood shop rather than huge empty luxury space. No people, no signage, no text, no logos, no computers. Morning side light through the large street window, beautiful light and shadow, truthful material textures, realistic construction details, editorial architecture photography with level verticals and restrained color. Eye-level camera at entrance looking diagonally into the space, 28mm perspective. Warm inviting but precise. One coherent photograph, not collage, not rendered web design, not mockup frame. This image illustrates an explicitly fictional spatial-design project in a strategic website demo.

## 확인한 구현

- 320·390·768·1440px 데모의 가로 넘침 없음, 이미지 로딩 확인.
- 설계 노트: 키보드 Enter로 열기, Escape로 닫기, 버튼으로 초점 복원 확인.
- 폼: 필수 선택 검증, 0㎡ 거부, 선택 항목 미정 허용, 초안 생성, 입력 변경 후 결과 숨김, 초기화 확인.
- 사용자 입력을 HTML로 해석하지 않는 텍스트 출력 확인.
- 복사 성공 또는 수동 복사 대안의 상태 안내 확인. 브라우저별 실제 클립보드 동작은 권한·실행 환경에 따라 다름.
- 실제 전환율·사용자 이해도·CWV 성능 점수·전체 WCAG 적합성을 측정했다고 주장하지 않음.

관련 독립 글: article/design-decisions-with-ai/, article/taste-into-design-system/. 기존 Brunch 링크는 유지.

