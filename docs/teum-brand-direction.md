# 틈 / TEUM — 브랜드 콘셉트와 제작 기록

## 프로젝트 정의

- 포트폴리오용 가상 티 브랜드. 실재하는 브랜드의 의뢰, 생산·판매 실적, 검증된 시장 조사나 성과를 가정하지 않음.
- 방향: ‘차를 우리는 짧은 틈’을 열린 타원, 넓은 기하학 워드마크와 여백으로 표현.
- 경험: 바쁜 중간에 스스로 선택하는 짧은 쉼. 말투는 담백하고 구체적으로.
- 구성: 브랜드 콘셉트, 네이밍, 벡터 아이덴티티, 컬러·서체 체계, 패키지 목업, 포스터, 티 카드, 에디토리얼 정물.
- 제작 환경: 기존 정적 HTML/CSS 사이트에 전용 CSS로 추가. 외부 폰트·스크립트·런타임 의존성 추가 없음.

## 시각 규칙

| 요소 | 규칙 |
| --- | --- |
| 주조색 | Deep Plum #382A35 |
| 기본 바탕 | Paper White #F3F0E8 |
| 강조색 | Soft Citron #D3DB8E |
| 재료 | 무코팅 종이와 브러시드 알루미늄의 대비 |
| 서체 | 커스텀 SVG 워드마크 / Georgia 영문 헤드라인 / Pretendard 한글·정보 |
| 심벌 | 위아래가 나뉜 길고 열린 타원. 비율과 선 사이의 간격 유지 |
| 조판 | 큰 문장과 작은 정보 블록의 대비. 한 화면에서 한 요소를 강조 |
| 사진 | 낮은 오후 자연광, 길게 드리운 그림자, 재료 표면이 보이는 근접 촬영 |
| 반응형 | 767px 이하에서 2단 설명·응용물은 1단으로 재구성. 컬러는 2+1단 |
| 테마 | 설명 영역은 사이트 테마에 대응. 브랜드 아트워크는 고유 색상 유지 |
| 동작 | 목차 앵커, Branding 필터, SVG 다운로드. 기존 메뉴·테마 사용 |

## 전달 파일

- 상세 페이지: project/teum/index.html
- 스타일: assets/css/teum.css
- 아이덴티티: assets/images/projects/teum/wordmark.svg, symbol.svg
- 사진 목업: assets/images/projects/teum/hero.webp, ritual.webp

## 생성 이미지의 범위

패키지·정물 사진은 내장 image_gen 도구로 생성한 콘셉트 목업입니다. 이미지에 표현된 로고와 인쇄 요소는 벡터 마스터의 정확한 재현이 아니므로 최종 생산 원고로 사용하지 않습니다. 정확한 로고 원본은 별도의 SVG입니다. 포스터·카드·서체 견본과 레이아웃은 HTML/SVG/CSS로 제작했습니다. 생성 이미지는 WebP로 형식 변환하고 프로젝트에 저장했습니다.

## 이미지 생성 프롬프트

### 1. 패키지 목업

Create a photorealistic art-directed brand identity packaging photograph, wide landscape composition 3:2, for fictional contemporary Korean loose-leaf tea brand "TEUM". Design concept: a small interval in the day, horizontal negative space. Museum-quality graphic design and still life, no website screenshot or presentation board. Scene: asymmetrical sculptural still life on pale warm paper-white studio surface with a folded offwhite paper backdrop. Three distinctive low wide cylindrical tea tins of brushed pale aluminium, two standing one lying, and one slim rectangular rigid paper tea box. A single simple white porcelain cup with pale tea at edge; no people, no plants, no ornate props. Packaging design must be precise and coherent: broad deep dark plum-purple matte paper wrap (#382A35), enormous widely spaced geometric uppercase wordmark "TEUM" in warm white, slender elongated horizontal slit/pill outline motif, tiny structured typesetting only "LOOSE LEAF TEA", "01", "LEAF", "50 g". One citron pale green variant (#D3DB8E) with dark plum wordmark, one uncoated ivory variant (#F3F0E8). Strong material contrast between soft uncoated paper and cold metallic lid edges. One loose pale-citron rectangular card partially under a tin has the same elongated slit symbol. Hard directional afternoon window light from upper left, beautiful long shadow geometry, tactile paper grain, subtle realistic imperfections, nuanced low saturation, medium format editorial product photography, elevated original Korean design studio aesthetic. Thoughtful negative space around objects, photograph at 30 degree downward angle, intentional cropping, visual hierarchy. Large packaging wordmark must spell exactly T E U M. Avoid flowers, spa stones, bamboo, gradients, beige monotony, gold foil, fake awards, random illegible typography, mockup watermarks. This will be the hero and thumbnail of a designer's branding case study.

### 2. 에디토리얼 정물

첫 번째 생성 이미지를 브랜드·재료·컬러 참조로 사용했습니다.

Create a photorealistic editorial still life for the fictional tea brand TEUM, a complementary image to the provided reference (reference is a brand/material/color reference, not an image to edit). Vertical 4:5 composition. Quiet close view of a shallow offwhite porcelain teacup containing pale green tea, on a dark plum (#382A35) table, with a softly folded warm-white linen napkin and a pale citron (#D3DB8E) small rectangular uncoated paper tea card placed partly under the saucer. On the card, large widely spaced geometric uppercase "TEUM" with exact spelling and below it one very narrow stretched horizontal oval outline symbol interrupted by an open gap across its center; no other card text. A sliver of brushed aluminium tea tin at the far edge, no additional props. Tea surface glints slightly in a shaft of low afternoon sunlight. Strong thoughtful asymmetry: teacup occupies upper left, card toward bottom right, plenty of unoccupied dark plum table. Beautiful contact shadows, tactile linen and thick paper edges, natural organic imperfections, realistic tea not coffee. Refined magazine still-life photography, muted and sophisticated color, 85mm lens, subtle grain, art gallery editorial treatment. Maintain exact brand palette and tactile product quality from reference. No people, no flowers, no spa clichés, no floating objects, no lettering overlay outside the card, no watermark.

## 실물 제작 전 검토 항목

소형 라벨 글자 크기, 인쇄와 종이에 따른 발색, 원통에 부착한 워드마크의 왜곡, 심벌 최소 크기는 실물 제작 전 확인해야 합니다. 기간·성과·기여도를 임의로 과거 경력처럼 표기하지 않았습니다.

