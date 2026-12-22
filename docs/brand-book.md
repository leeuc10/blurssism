blurssism은 브랜드 성격이 뚜렷한 웹 화면을 위한 디자인 시스템입니다. 콘텐츠·프로필·설정·랜딩 화면을 기준으로 하며, 정보 밀도가 높은 업무 화면에는 간격과 행동 위계를 따로 설계해야 합니다. **글래스모피즘과 블러 효과의 조합**이 핵심으로, 따뜻한 종이와 먹으로 된 차분한 바탕 위에 우유 거품 색 젖빛 크레마 **블러레마(Blurema)**를 필요한 곳에만 띄웁니다. 유리 표현은 Apple Liquid Glass와 Samsung One UI에서 영감을 받았지만, 맑고 반짝이는 유리 대신 캐러멜빛 띠가 얹힌 젖빛 면으로 바꿨고, 색은 **카페인**에서 가져왔습니다. 우유 거품 같은 크림색 바탕, 에스프레소 같은 글자, 블랙커피 같은 검정 강조색이 기본이고, 팔레트 14종이나 브랜드색 하나로 만든 팔레트로 바꿀 수 있습니다. 시각적 핵심은 세 가지입니다. **바탕은 조용하게, 떠 있는 것만 크레마로, 강조는 한 번만.**

## 원칙

1. **90 / 10.** 화면 면적의 90% 이상은 `paper` 계열과 `ink` 계열입니다. `accent`, `positive`, `deco` 같은 색은 합쳐서 10%를 넘지 않습니다.
2. **크레마는 떠 있는 것에만.** 내비게이션 바, 탭바, 시트, 토스트, 이미지 위 캡션처럼 콘텐츠 *위에 떠 있는* 요소만 크레마입니다. 본문 카드, 입력창, 리스트는 불투명한 `paper-raised`입니다. 크레마 위에 크레마를 겹치지 않습니다.
3. **화면당 행동 하나.** `primary` 버튼(강조색 채움. `accent`는 같은 버튼의 별칭)은 한 화면에 하나만 둡니다. `Button`의 기본값은 `ghost`이며 핵심 행동에 `variant="primary"`를 명시합니다.
4. **사람의 문장은 명조로.** 인용, 사용자가 쓴 글, 큰 이름은 `serif`(Blurssism Serif). 그 밖의 모든 UI는 `sans`(Blurssism Sans)입니다.
5. **캡슐과 큰 모서리.** 누를 수 있는 것은 모두 `radius-full` 캡슐이고, 담는 것은 `radius-lg`(24px) 이상입니다.

## 글쓰기

- **해요체**를 씁니다. "저장했어요", "다시 시도해 주세요". 합니다체나 반말은 쓰지 않습니다. 이 규칙은 화면에 나오는 UI 문구(버튼, 안내, 오류, 빈 화면) 기준입니다. 이 브랜드북 같은 개발 문서는 합니다체로 씁니다.
- 버튼은 짧은 동사형입니다: "저장하기", "시작하기", "삭제하기". "확인"은 정말 확인만 할 때 씁니다.
- 오류는 무엇이 잘못됐는지보다 **어떻게 고치는지**를 말합니다: "8자 이상 입력해 주세요."
- UI 문구에 이모지와 느낌표를 쓰지 않습니다. 숫자는 아라비아 숫자, 단위는 붙여 씁니다("3분 전", "24장").
- 메타 정보는 가운뎃점으로 구분합니다: "사진 24장 · 10월 4일".
- 줄바꿈은 단어 단위입니다(`word-break: keep-all`).

## 색

| 역할 | 토큰 | 규칙 |
| --- | --- | --- |
| 바탕 | `paper` → `paper-raised` → `paper-sunken` | 페이지는 `paper`, 카드·입력창은 `paper-raised`, 눌린 곳·자리표시는 `paper-sunken`. 기본은 크림색이고 `data-background`로 바꿀 수 있습니다(아래 "배경"). |
| 글자 | `ink`, `ink-muted`, `ink-subtle` | 제목·본문 `ink`, 보조 `ink-muted`, 자리표시·시간 `ink-subtle`. 모두 paper 계열 위에서 4.5:1 이상. |
| 선 | `line`, `line-strong` | 장식 구분선은 `line`. 입력창·칩·스위치처럼 조작 요소의 테두리는 3:1을 넘는 `line-strong`. |
| 강조 | `accent`, `accent-soft`, `on-accent`, `accent-ink` | 기본은 블랙(블랙커피의 검정). 팔레트에 따라 바뀝니다. primary 버튼 채움과 선택·활성·브랜드 순간에만. 채움 위 글자는 반드시 `on-accent` (다크에서는 어두운 글자로 바뀝니다). `accent-ink`(링크·활성 글자)는 본문 `ink`와 구분되는 색이어야 하며, 블랙 팔레트에서는 캐러멜빛입니다. |
| 상태 | `positive`, `warning`, `danger`, `info` (+ `-soft`) | 색만으로 알리지 않습니다. 항상 단어, 필요하면 아이콘. `info`는 파랑이라 `danger`와 색각에 상관없이 구분됩니다. |
| 장식 | `deco` | 크레마색. 일러스트·자리표시 도형 전용, 글자를 올리지 않습니다. 팔레트에 따라 바뀝니다. (`apricot`은 1.2 호환용 별칭) |
| 크레마 | `crema-fill`, `crema-fill-strong`, `crema-stroke`, `crema-tint-accent`, `crema-ink-muted`, `scrim`, 재질 `crema-edge`·`crema-band`·`crema-grain`·`crema-light` | 아래 "크레마 재질 — 블러레마" 참고. 두꺼운 크레마 위 보조 글자는 `ink-muted` 대신 `crema-ink-muted`. |

다크 테마는 같은 이름의 토큰이 값만 바뀝니다. 코드에서는 hex를 직접 쓰지 말고 항상 `var(--토큰)`을 씁니다.

## 팔레트

강조색 묶음(`accent`, `accent-soft`, `on-accent`, `accent-ink`, `crema-tint-accent`)과 장식색(`deco`)만 바뀌고, 바탕·글자·상태색은 모든 팔레트에서 같습니다. `<html data-palette="matcha">`처럼 고르고, 지정하지 않으면 블랙입니다.

**카페인 7종**

| id | 이름 | 느낌 | 라이트 accent | 다크 accent |
| --- | --- | --- | --- | --- |
| `black` | 블랙 (기본) | 블랙커피의 검정 채움과 캐러멜빛 글자 강조 | `#000000` | `#f2f2f2` |
| `espresso` | 에스프레소 | 볶은 원두의 갈색과 크레마 | `#7a4524` | `#e2ab7a` |
| `matcha` | 말차 | 녹차의 차분한 초록 | `#3e6b35` | `#a3d48f` |
| `chai` | 차이 | 향신료 밀크티의 주황 | `#9a4512` | `#f2a66a` |
| `coldbrew` | 콜드브루 | 차갑게 우린 커피의 깊은 남색 | `#2b4c74` | `#9cc1ea` |
| `mocha` | 모카 | 초콜릿과 장미빛 코코아 | `#7c3a46` | `#e8a5b0` |
| `classic` | 클래식 | 자두색 | `#7a3b69` | `#e0a6cf` |

**웹 기본 7종** — 커피와 상관없이 웹에서 자주 쓰는 색을 크림 바탕에 맞게 채도를 낮추고 깊이를 맞췄습니다.

| id | 이름 | 느낌 | 라이트 accent | 다크 accent |
| --- | --- | --- | --- | --- |
| `blue` | 블루 | 링크와 버튼에서 가장 익숙한 파랑 | `#1d5bb8` | `#8eb9f5` |
| `indigo` | 인디고 | SaaS와 개발 도구에서 흔한 남보라 | `#4a3fb5` | `#aaa6f4` |
| `violet` | 바이올렛 | 창작 도구와 커뮤니티의 보라 | `#7038a8` | `#cfa6f2` |
| `teal` | 틸 | 헬스케어와 핀테크의 청록 | `#0e6b66` | `#78d0c4` |
| `emerald` | 에메랄드 | 결제와 성장 서비스의 선명한 초록 | `#13704a` | `#7fd6a5` |
| `pink` | 핑크 | 커머스와 뷰티의 분홍 | `#b0306a` | `#f49ac0` |
| `graphite` | 그래파이트 | 색 없이 먹색 하나로 쓰는 단색 | `#3b3632` | `#e2dbd2` |

**브랜드색으로 만들기** — 쓸 색 하나를 넣으면 그 색에 맞춰 강조색 묶음(`accent`·`accent-soft`·`on-accent`·`accent-ink`·`deco`·`crema-tint-accent`)을 라이트·다크 모두 만듭니다. 바탕과 글자, 상태색은 그대로라 90/10 원칙이 유지됩니다.

```js
import { applyBrandColor } from "@caffeinecatkr/blurssism/utils";
const p = applyBrandColor("#ff5a1f");      // <style>을 넣고 <html data-palette="brand">로 바꿉니다
p.warnings.forEach((w) => console.warn(w.message));
```

- 흰 글자가 4.5:1을 못 넘는 밝은 색은 라이트 테마에서 필요한 만큼만 어둡게 맞추고, 원래 색은 장식색(`deco`)으로 남깁니다. 다크 테마에서는 밝고 조금 차분하게 맞춥니다.
- 빨강·노랑·초록처럼 상태색과 헷갈리는 색, 채도가 거의 없는 색이면 `warnings`로 알려 줍니다.
- 서버 렌더링: `createPalette(색)`과 `paletteToCss(팔레트)`로 CSS 문자열을 만들어 `<style>`에 넣습니다. 터미널에서는 `npx @caffeinecatkr/blurssism palette "#ff5a1f"`로 CSS를 출력합니다.
- id를 주면 여러 개를 둘 수 있습니다: `applyBrandColor("#03c75a", { id: "green" })`. 만든 id는 `setPalette`로도 고를 수 있습니다.

- 모든 팔레트 × 라이트·다크에서 글자 대비 4.5:1, 조작 요소 3:1 이상입니다. 저장소의 `npm run check`가 팔레트 14종, 브랜드색 133개로 만든 팔레트, 내장 배경 3종과 배경색 48개로 만든 바탕을 198,094개 조합으로 검사합니다. 불투명한 바탕 56,890개와, 크레마 위 글자 141,204개(진한 로스팅과 뒤가 완전한 검정·흰색인 최악의 경우, 데스크톱 모드 포함)입니다.
- 한 화면에는 팔레트 하나. 섹션마다 팔레트를 바꾸지 않습니다. 예외는 팔레트 고르기 화면처럼 팔레트 자체를 보여 줄 때뿐입니다.
- 사용자에게 고르게 하려면 `PalettePicker`를 쓰고, 선택은 소비자가 저장해 다음 방문 때 `setPalette(id)`로 복원합니다.
- 상태색(`positive`·`warning`·`danger`·`info`)은 팔레트와 상관없이 고정이라, 말차·에메랄드의 초록과 `positive`, 블루와 `info`가 비슷해 보여도 의미는 단어와 아이콘으로 구분합니다.
- 노랑과 빨강은 `warning`·`danger`와 헷갈려서 팔레트로 두지 않습니다. 브랜드색이 노랑이면 `deco`로만 쓰세요.
- `graphite`는 강조색 없이 먹색으로만 꾸미는 단색 팔레트입니다. 색이 브랜드를 대신하지 않는 도구형 화면에 맞습니다.
- `PalettePicker group="web"`처럼 한 묶음만 보일 수 있습니다.

## 배경

바탕 묶음(`paper`·`paper-raised`·`paper-sunken`·`line`)은 팔레트와 따로 고릅니다. 글자·강조·상태색은 그대로라 어느 팔레트와도 함께 쓸 수 있고, 90/10 원칙(바탕 90% 이상)도 그대로입니다. `<html data-background="white">`처럼 고르고, 지정하지 않으면 크림입니다.

| id | 이름 | 느낌 | 라이트 paper | 다크 paper |
| --- | --- | --- | --- | --- |
| `cream` | 크림 (기본) | 우유 거품 같은 따뜻한 크림색 | `#faf6f0` | `#16110d` |
| `white` | 화이트 | 색 없는 흰 바탕. 카드는 테두리로 구분 | `#ffffff` | `#121212` |
| `gray` | 그레이 | 옅은 회색 바탕 위에 흰 카드 | `#f2f2f2` | `#1a1a1a` |

**아무 색으로 만들기** — `applyBackgroundColor("#f5f0ff")`는 색 하나로 라이트·다크 바탕 묶음을 만들고 `<html data-background="custom">`으로 바꿉니다.

```js
import { applyBackgroundColor } from "@caffeinecatkr/blurssism/utils";
const bg = applyBackgroundColor("#f5f0ff", { dark: "#15121c" });   // dark는 생략하면 같은 색조로 만듭니다
bg.warnings.forEach((w) => console.warn(w.message));
```

- 카드(`paper-raised`)·눌린 면(`paper-sunken`)·구분선(`line`)은 크림 기본값과 같은 명도 차이로 만들고, 채도는 50%까지로 눌러 차분하게 둡니다.
- `ink`가 세 바탕 모두에서 7:1, 상태색이 4.5:1, 내장 팔레트 14종의 강조색이 3:1·`accent-ink`가 4.5:1을 넘을 때까지 바탕을 필요한 만큼만 밝게(다크는 어둡게) 옮기고 `warnings`로 알려 줍니다.
- `ink-muted`·`ink-subtle`·`line-strong`이 모자라면 그것만 조금 진하게(다크는 밝게) 맞춥니다.
- **적응형 블러레마:** 크레마의 우유 거품 채움(`crema-fill`·`crema-fill-strong`)과 거품 결(`crema-grain`)이 바탕을 따라갑니다. 채움은 라이트에서 `paper`, 다크에서 `paper`와 `paper-raised` 사이 색이고, 결은 기본 결의 명도는 두고 색조와 채도만 바탕을 따라요(흰·회색 바탕이면 무채색 결). 크림 바탕이면 기본 토큰과 똑같습니다. 다만 채움의 밝기는 기본 크레마보다 어두워지지(다크는 밝아지지) 않게 막아서, 뒤가 검정·흰색이어도 크레마 위 글자 대비가 그대로입니다. 값은 `backgroundCrema(배경)`으로 받을 수 있어요.
- **무채색 바탕:** 화이트·그레이처럼 채도가 낮은 바탕일수록 크레마 채움을 `paper-raised` 쪽으로 밝히고, 거품 결·크레마 띠·장식색 섞는 비율을 줄여 탁해 보이지 않게 합니다. 크림만큼 따뜻한 바탕이면 기본값 그대로입니다.
- **다크 거품 결:** 결 위에 팔레트 장식색 층을 `color` 블렌드로 얹어(`crema-grain-tint`, 다크 40%) 밝기는 두고 색조만 팔레트를 따라가게 합니다.
- 채도가 높은 바탕은 `saturated` 경고를 냅니다. 화면 대부분을 덮는 색이라 눈이 쉽게 피로합니다.
- 서버 렌더링은 `backgroundToCss(createBackground(색))`. 브랜드색 팔레트와 함께 쓰면 `createPalette(브랜드색, { background: bg })`로 그 바탕 위에서 대비를 맞춥니다.

## 크레마 재질 — 블러레마(Blurema)

블러레마는 **blur + crema**, blurssism의 떠 있는 면을 만드는 재질입니다. 맑게 비치고 반짝이는 유리 대신, 에스프레소 위 크레마처럼 따뜻하고 부드러운 젖빛 면입니다. 이 재질로 만든 면을 **크레마**라고 부릅니다(얇은 크레마, 크레마 모드 등). 코드 이름도 crema입니다(`.bl-crema`, `data-crema`, `applyCremaPreference`). 다섯 층을 겹칩니다.

**용어** — "crema"가 붙은 이름이 많아 무엇을 가리키는지 먼저 정리합니다.

| 이름 | 뜻 | 바꾸면 |
| --- | --- | --- |
| 블러레마(Blurema), 크레마 면 | 재질 이름과 그 재질로 만든 면. 클래스 `.bl-crema`(얇게)·`.bl-crema-thick`(두껍게)·`.bl-crema-lite`(블러 없이) | 어떤 요소를 떠 있게 보일지 |
| `crema-fill` · `crema-fill-strong` | 2층 우유 거품 채움색(반투명). 얇은 면·두꺼운 면 | 면의 불투명도와 색조 |
| `crema-grain` · `crema-grain-tint` | 3층 거품 결 노이즈와 그 위에 얹는 팔레트 색조(다크만) | 결의 세기·색 |
| `crema-tint` · `crema-tint-mix` | 띠 색(`deco`와 `accent`를 섞은 결과)과 그 비율 | 띠의 색 |
| `crema-band` · `crema-band-top/lip/mid/low` | 4층 띠 그라디언트와 높이별 세기 | 띠의 모양과 진하기 |
| `crema-edge` · `crema-stroke` | 5층 위쪽 1px 가장자리 선과 테두리 | 가장자리의 밝기 |
| `crema-light` · `crema-light-strength` | 데스크톱 모드의 캐러멜빛(선택 기능인 포인터 빛) | 빛의 색과 세기 |
| `crema-saturate` · `blur-md` · `blur-lg` | 1층 블러의 채도와 반경 | 뒤가 번지는 정도 |
| `crema-tint-accent` · `crema-ink-muted` | 크레마 위 선택 상태 틴트와 보조 글자색 | 크레마 위 UI 색 |
| `data-crema="off \| on \| rich"` | 크레마 모드(기기별 3단계) | 블러를 쓸지, 얼마나 깊게 |
| `crema-fill-tint` | 채움에 섞는 팔레트 장식색 비율 | 브랜드색이 크레마에 배는 정도 |

| 층 | 토큰 | 하는 일 |
| --- | --- | --- |
| 1. 블러 | `blur-md`·`blur-lg`, `crema-saturate` 125% | 뒤를 번지게 합니다. 채도는 조금만 올려 쨍하지 않게 둡니다. |
| 2. 우유 거품 색 | `crema-fill`, `crema-fill-strong` | 흰색이 아니라 `paper`(크림색)가 비치는 면입니다. |
| 3. 거품 결 | `crema-grain` | 고운 정지 노이즈(라이트 .26, 다크 .16). 크레마를 액체가 아니라 거품처럼 보이게 하되, 옅게 둬서 면이 매트한 판이 아니라 흐린 유리로 읽힙니다. 비용은 아래 "벤치마크" 참고. |
| 4. 크레마 띠 | `crema-band` | 에스프레소 잔을 옆에서 본 크레마처럼, 면 위쪽 가장자리에 캐러멜빛이 조금 더 고이고 아래로 옅어지면서 **면 전체에 고르게 남습니다**. 팔레트의 `deco`와 `accent`를 섞은 색(`--crema-tint`)이고, 세기는 `crema-band-top`·`lip`·`mid`·`low`가 정합니다. 블러레마를 다른 크레마와 구별하는 가장 큰 표시입니다. |
| 5. 크레마 가장자리 | `crema-edge` (`shadow-crema`의 안쪽 선) | 흰 반사광 대신 `deco`가 섞인 따뜻한 1px 선입니다. |

우유 거품 채움과 거품 결은 배경을 따라(아래 "배경" 참고), 크레마 띠와 가장자리는 팔레트를 따라 색이 바뀝니다. 채움도 팔레트의 `deco`를 조금(`crema-fill-tint`: 라이트 12%, 다크 10%) 머금어 브랜드색을 바꾸면 블러레마 전체가 그 색으로 살짝 물듭니다. 다크는 밝은 글자 대비 때문에 덜 섞습니다(말차면 녹차 거품빛, 블루면 하늘빛). 다크에서는 `deco`를 더 많이 섞어(`crema-tint-mix` 90%) 띠가 밝은 글자를 가리지 않게 합니다. `color-mix`를 지원하지 않는 브라우저에서는 에스프레소 기본값으로 보입니다.

두께는 두 가지입니다.

- **얇은 크레마** (`.bl-crema`): `crema-fill` + `blur-md` + `shadow-crema`. 탭바, 내비게이션 바, 이미지 위 캡션, 떠 있는 아이콘 버튼. **짧은 라벨만, 글자색은 `ink`만** 올립니다. 뒤가 검정이든 흰색이든 4.5:1 이상입니다. 보조 글자(캡션의 메타 정보 등)도 `ink`로 쓰고 크기로 위계를 줍니다.
- **두꺼운 크레마** (`.bl-crema-thick`): `crema-fill-strong` + `blur-lg` + `shadow-sheet`. 바텀시트, 토스트, 다이얼로그처럼 **글이 길어지는 패널**. 배경이 무엇이든 `ink`와 `crema-ink-muted` 글자가 4.5:1 이상 유지됩니다. `ink-muted`는 쓰지 않습니다.
- 크레마 안에 든 아이콘 버튼은 블러를 다시 걸지 않습니다(뒤가 이미 흐려져 있어 차이가 없고 예산만 씁니다).

규칙:
- 크레마 뒤에는 반드시 비쳐 보일 무언가(스크롤되는 콘텐츠, 이미지, 색 면)가 있어야 합니다. 단색 바탕 위의 크레마는 그냥 크림색 상자입니다.
- 반사광을 흰 그라디언트나 굴절 효과로 흉내 내지 않습니다. 빛은 크레마 가장자리 한 줄과, 데스크톱 모드의 따뜻한 빛뿐입니다.
- `backdrop-filter`를 지원하지 않거나 사용자가 `prefers-reduced-transparency: reduce`를 켜면 `paper-raised`로 대체합니다(bundle.css에 들어 있습니다).
- 시트·모달 뒤에는 `scrim`만 깝니다. 다이얼로그 본체가 이미 블러라, 뒤에 블러를 한 번 더 걸지 않습니다.

**진한 로스팅 — `data-roast="dark"` (3.2, 선택)**

`<html data-roast="dark">` 또는 `setRoast("dark")`로 크레마를 더 진하게 합니다. 모드(`data-crema`)는 블러를, 로스팅은 색의 진하기를 정하므로 함께 쓸 수 있습니다.

- 진해지는 것: 띠의 맨 위(2.2배), 거품 결에 도는 팔레트 색(+50%p), 고일 때 퍼지는 빛(1.5배).
- 그대로인 것: 글자가 놓이는 자리의 띠, 블러 반경, 움직임의 길이. 블러 예산도 같습니다.
- 띠의 세기는 배경별 값에 곱합니다. 흰색·회색 배경에서 띠를 옅게 하는 보정이 남습니다.
- 에스프레소·차이처럼 색이 있는 팔레트에서 차이가 크고, 블랙·그래파이트에서는 은은합니다.

## 이름 바꾸기 (1.5 → 2.0)

1.5부터 코드 이름이 glass에서 crema로 바뀌었고, 옛 glass 이름은 **2.0에서 제거**됐습니다. 별칭 CSS(선택자 104개 복제, 모든 `--crema-*` 변수가 `--glass-*`를 경유)를 들고 가는 비용이 1.x 사용자 수에 비해 컸습니다. 화면에 남은 `.bl-glass`·`data-glass`는 `auditCrema()`가 `legacy-glass`로 찾아 줍니다.

| 1.4까지 (2.0에서 제거됨) | 1.5부터 |
| --- | --- |
| `.bl-glass` · `.bl-glass-thick` · `.bl-glass-lite` | `.bl-crema` · `.bl-crema-thick` · `.bl-crema-lite` |
| `.bl-btn-glass`, `variant="glass"` | `.bl-btn-crema`, `variant="crema"` |
| `<html data-glass="off\|on\|rich">` | `<html data-crema="off\|on\|rich">` |
| `applyGlassPreference()` · `setGlassMode()` · `getGlassMode()` · `shouldReduceGlass()` | `applyCremaPreference()` · `setCremaMode()` · `getCremaMode()` · `shouldReduceCrema()` |
| `GlassMode` · `GlassOptions` (타입) | `CremaMode` · `CremaOptions` |
| `--glass-fill` · `--glass-fill-strong` · `--glass-stroke` · `--glass-tint-accent` | `--crema-fill` · `--crema-fill-strong` · `--crema-stroke` · `--crema-tint-accent` |
| `--glass-edge` · `--glass-crema` · `--glass-grain` · `--glass-light` · `--crema`(1.4의 띠 색) | `--crema-edge` · `--crema-band` · `--crema-grain` · `--crema-light` · `--crema-tint` |
| `--shadow-glass` · `--glass-saturate` | `--shadow-crema` · `--crema-saturate` |

## 검사

규칙은 문서로만 두지 않고 저장소가 검사합니다. `npm run check`:

| 검사 | 무엇을 | 어디서 |
| --- | --- | --- |
| 대비 | 팔레트 14종·브랜드색 133개·배경 51종의 198,094개 조합(진한 로스팅 포함, 크레마 위 글자는 뒤가 검정·흰색인 최악까지), `accent-ink`가 `ink`와 구분되는지(ΔE 12 이상) | `scripts/check.mjs` |
| 동작 | jsdom + React로 실제 렌더: 제어·비제어, 방향키, 다이얼로그 포커스·Esc·닫힘 애니메이션, 토스트 타이머, 탭·메뉴·아코디언·페이지 | `scripts/test.mjs` (`npm test`) |
| 접근성 | axe-core로 대표 화면(컴포넌트 25개)의 위반 0건. 대비 규칙은 위 검사가 맡음 | 같은 파일 |
| 서버 렌더링 | 컴포넌트 전부를 react-dom/server로 그려 마크업 확인, 로케일 전환 | `scripts/ssr.mjs` |
| 타입 | svelte-check, tsc(실제 쓰임새 + 틀린 쓰임새가 오류 나는지) | `scripts/types-test.tsx` |
| 개발 중 | `auditCrema()`: 블러 예산, primary 개수, 강조색 면적 추정(90/10), 영역별 팔레트, 남은 glass 이름. 면적은 단색과 토큰 색을 사용한 그라디언트 전체를 세며 사진·외부 이미지는 판별하지 못함 | 브라우저 콘솔 |

| 시각 회귀 | 예시 페이지 20개 × 팔레트·테마 3종 × 데스크톱·폰 = 스크린샷 120장을 기준 이미지와 비교. 3.2에서 더한 `Print` 6장은 기준을 아직 찍지 않아 `npm run visual:update`를 한 번 돌려야 합니다(`npm run visual`, 기준 갱신은 `npm run visual:update`). 기준은 macOS Chromium이라 로컬에서 비교하고, CI는 Linux 스크린샷을 artifact로 올립니다 | `scripts/visual/visual.spec.mjs` |

질감·간격·색을 바꾸면 `npm run visual`이 어디가 달라졌는지 diff 이미지로 보여 줍니다. 의도한 변화면 기준을 갱신합니다.

## 다른 디자인 시스템과 다른 점

| | blurssism | 흔한 방식 |
| --- | --- | --- |
| 크레마 | 블러레마: 크림색 젖빛 + 거품 결 + 팔레트를 따라가는 캐러멜빛 띠 | 맑은 유리와 흰 반사광(Apple Liquid Glass), 중립 회색 아크릴(Fluent), 유리 없이 색 높이로 층 구분(Material) |
| 크레마 사용량 | 규칙으로 정한 예산(화면당 3개, 데스크톱 6개)과 기기별 자동 3단계(끄기·기본·데스크톱) | 크레마를 어디에 몇 개 쓸지는 앱이 판단 |
| 브랜드색 | 색 하나를 넣으면 강조색 묶음만 만들고 바탕 90%는 그대로. 라이트·다크 모두 WCAG 대비를 맞추고, 상태색과 헷갈리는 색은 경고 | 색 하나로 화면 전체 톤을 바꾸는 방식(Material의 다이내믹 컬러), 또는 직접 조합 |
| 검증 | `npm run check`가 팔레트 14종, 브랜드색 133개, 배경 51종으로 198,094개 대비 조합(크레마 위 글자 포함)을 매번 검사, 개발 중에는 `auditCrema()`가 블러 예산과 primary 개수를 셈 | 문서로 기준만 안내 |
| 언어 | 한국어 화면 기준: Blurssism Sans·Serif, 해요체, `keep-all` 줄바꿈 | 영어 기준, 한국어는 따로 조정 |
| 쓰는 곳 | 하나의 원본에서 React·Svelte 5·CSS만 | 프레임워크 하나에 묶임 |

## 성능 — 블러 예산

블러(`backdrop-filter`)는 GPU를 많이 씁니다. 다음 예산을 지킵니다.

- **한 화면(뷰포트)에 크레마는 3개까지.** 보통 NavBar + TabBar + (Sheet·Dialog·Toast 중 하나).
- **반복되는 목록 안에는 블러를 넣지 않습니다.** 피드·갤러리의 MediaCard는 `lite`(블러 없는 `.bl-crema-lite`)로, 블러는 상세 화면의 한 장에만 씁니다.
- **블러 반경을 애니메이션하지 않습니다.** 크레마는 `opacity`와 `transform`으로만 나타나고 사라집니다.
- **화면 전체를 덮는 블러는 잠깐만.** `blur-lg`는 시트·다이얼로그처럼 떠 있다 사라지는 요소에, 상시 노출되는 넓은 면에는 `blur-md` 이하.
- **기기에 맞춰 세 단계로 바꿉니다.** 앱 시작 시 `applyCremaPreference()`를 한 번 부르면 `<html data-crema>`가 정해집니다.
- **개발 중에는 세어 봅니다.** `auditCrema()`를 켜 두면 화면이 바뀔 때마다 보이는 블러 면을 세어, 예산을 넘거나 primary 버튼이 둘 이상이면 콘솔에 알려 줍니다(배포 빌드에서는 아무것도 하지 않습니다). 한 번만 보려면 `checkCrema()`.

| 모드 | 언제 | 무엇이 달라지나 | 블러 예산 |
| --- | --- | --- | --- |
| `off` | 메모리 4GB 미만(2GB 이하), 그런 브라우저에서 코어 4개 미만, 데이터 절약, 투명도 줄이기 | 모든 크레마가 불투명 | 0 |
| `on` (기본) | 그 밖의 기기, 모바일 | 블러레마 기본 | 화면당 3개 |
| `rich` (데스크톱 모드) | lg(1120px) 이상 화면 + 마우스 + 코어 6개·메모리 8GB 이상 | 블러 32/48px(기본의 약 1.3배), 라이트에서 조금 더 비치는 크레마, 두 겹 그림자, 왼쪽 위에서 드는 캐러멜빛(`crema-light`), 크레마 버튼 호버 시 떠오름. 포인터를 따라오는 빛은 선택(`pointerLight: true`) | 화면당 6개 |

- **데스크톱 모드는 개발자가 켜고 끕니다.** 기본은 `"auto"`(조건이 맞으면 켬, 창 크기가 바뀌면 다시 판단)입니다.
  - 끄기: `applyCremaPreference({ rich: false })`
  - 항상 켜기: `applyCremaPreference({ rich: true })`
  - 포인터를 따라오는 빛 켜기: `applyCremaPreference({ pointerLight: true })`. 기본은 꺼짐입니다. 마우스가 움직일 때마다 블러 면을 다시 칠하므로, 켜면 포인터 근처 면만 다시 칠하고 나머지는 건드리지 않습니다.
  - 바로 정하기: `setCremaMode("off" | "on" | "rich" | "auto")`, 지금 모드는 `getCremaMode()`
  - CSS만 쓸 때는 `<html data-crema="rich">`를 직접 넣어도 됩니다(포인터 빛은 JS가 필요합니다).
  - 동작 줄이기 설정이면 포인터 빛은 켜도 꺼집니다. 사용자 설정 화면에 "크레마 효과" 토글로 `setCremaMode`를 연결해도 좋습니다.
- 저사양 기준은 `applyCremaPreference({ minMemory: 4, minCores: 4 })`로 바꿀 수 있습니다. 코어 수는 메모리를 알려 주는 브라우저(Chromium)에서만 봅니다. Safari는 코어 수를 줄여서 알려 주기 때문입니다.
- `backdrop-filter`를 지원하지 않는 브라우저는 자동으로 `paper-raised`로 대체됩니다.
- 메모리를 알려 주지 않는 브라우저(Safari·Firefox)에서는 코어 2개 이하, `prefers-reduced-transparency`, 데이터 절약, `update: slow`만 자동으로 잡힙니다. 더 정확히 하려면 `applyCremaPreference({ probe: true })`: 화면 밖에 블러 면 4개를 그려 12프레임을 돌리고 한 프레임이 24ms를 넘으면 `off`로 바꿉니다(약 200ms).

**벤치마크** — `scripts/bench/crema.html?n=개수`. 배경을 매 프레임 움직이며 크레마 면 n개를 올리고 120프레임의 평균 프레임 시간(ms)을 잽니다. 아래는 M 시리즈 맥의 Chromium, 60Hz 기준입니다. 기기마다 다르니 자기 기기에서 직접 돌려 보세요.

| 설정 | 면 6개 | 면 60개 |
| --- | --- | --- |
| 불투명(`off`) | 16.7 (60fps) | 16.7 (60fps) |
| 블러만 | 16.7 | 32.4 (31fps) |
| 블러 + 거품 결 | 16.7 | 33.3 |
| 블러레마 전체(결·띠·블렌드) | 16.7 | 33.8 |
| 데스크톱 모드(32px·두 겹 그림자) | 16.7 | 34.7 (p95 50) |

읽는 법: 비용의 거의 전부는 **블러 자체**(면 60개에서 프레임 시간 두 배)이고, 거품 결·띠·블렌드는 블러 위에 약 4%를 더합니다. 그래서 예산은 "결을 뺄지"가 아니라 **블러 면의 개수**로 정합니다(화면당 3개, 데스크톱 6개). 데스크톱 모드는 두 겹 그림자 때문에 p95가 튀므로 넉넉한 기기에서만 켭니다.

## 타이포그래피

- `sans`: Blurssism Sans → 시스템 산세리프(Apple SD Gothic Neo, 맑은 고딕).
- `serif`: Blurssism Serif → Noto Serif KR → 시스템 명조.
- 두 글꼴은 Pretendard와 Gowun Batang에서 KS X 1001 한글 2350자와 영문·숫자·기호만 남긴 사본입니다(SIL OFL, 예약 이름 때문에 이름을 바꿈). 2350자 밖의 드문 글자는 시스템 글꼴로 보입니다. 다시 만들 때는 `python3 scripts/subset-fonts.py`.
- 글꼴은 `fonts.css`가 jsDelivr에서 불러옵니다. `tokens.css`·`bundle.css`는 글꼴을 불러오지 않으니 `fonts.css`를 함께 넣거나, CSP·사내망 때문에 CDN을 못 쓰면 `fonts.css` 대신 `fonts.local.css`를 불러옵니다. 패키지에 든 글꼴 파일(`dist/fonts/`)을 써서 따로 할 일이 없습니다(번들러가 파일을 함께 내보내고, 번들러가 없으면 `fonts.local.css`와 `fonts/` 폴더를 같이 올립니다).
- 스타일: `hero` 44~96(명조, 화면 폭 따라) · `display` 48/56 · `title-1` 32/40 · `quote` 25/36 (명조) / `title-2` 25/32 · `title-3` 20/28 · `body` 16/26 · `body-strong` 16/26 · `body-sm` 14/22 · `label` 15/20 · `caption` 12/16 (산세리프).
- 클래스는 `.bl-body`·`.bl-title-1`처럼 `bl-` 접두어를 씁니다(2.0. 전에는 `.body`처럼 접두어가 없어 소비자 CSS와 충돌했습니다). 값은 `--text-body-size`·`--text-body-line`·`--text-body-weight`·`--text-body-tracking` 같은 변수로도 나오고, 컴포넌트가 px 대신 이 변수를 읽습니다. 그래서 `:root { --text-body-size: 17px }`처럼 덮어쓰면 입력창·카드 본문까지 함께 바뀝니다.
- 단계는 16 → 20 → 25 → 32 → 48로 1.25배 이상 벌어집니다. 랜딩의 첫 문장은 `hero`로 크게, 명조로 씁니다. 같은 화면에서 비슷한 크기를 둘 쓰지 않습니다.
- 한글 본문의 행간은 1.6(16/26)입니다. 제목은 자간을 −0.01 ~ −0.02em 좁힙니다.
- 긴 글 본문은 `prose-max`(640px)를 넘지 않게 합니다.
- 굵기는 400 / 500 / 600 / 700 네 가지만 씁니다.

## 간격과 레이아웃

- 4px 단위: `space-1` 4 · `space-2` 8 · `space-3` 12 · `space-4` 16 · `space-5` 20 · `space-6` 24 · `space-8` 32 · `space-12` 48 · `space-16` 64 · `space-24` 96.
- 카드 안쪽 `space-5`, 카드 사이 `space-6`, 섹션 사이 `space-12`(모바일) · `space-16`(데스크톱), 랜딩의 큰 구분은 `space-24`.
- 화면 크기별 규칙은 아래 "반응형"을 따릅니다.

## 반응형

**먼저** — 모든 페이지의 `<head>`에 `<meta name="viewport" content="width=device-width, initial-scale=1">`를 넣습니다. 없으면 폰 브라우저가 980px 너비로 그려서 아래 단계가 하나도 적용되지 않습니다.

**단계** — 모두 min-width 기준(모바일 우선)입니다.

| 단계 | 너비 | 기기 | 그리드 열 | 거터 | 좌우 여백 |
| --- | --- | --- | --- | --- | --- |
| `xs` | 0–599px | 폰 | 4 | 16 | 16 |
| `sm` | 600–767px (`bp-sm`) | 큰 폰 가로·폴더블 | 8 | 16 | 24 |
| `md` | 768–1119px (`bp-md`) | 태블릿 | 8 | 24 | 32 |
| `lg` | 1120–1439px (`bp-lg`) | 노트북·데스크톱 | 12 | 24 | 40 |
| `xl` | 1440px+ (`bp-xl`) | 넓은 모니터 | 12 | 32 | 48 |

- 거터·여백·열 수는 `--grid-gutter`, `--grid-margin`, `--grid-columns` 변수로 단계마다 자동으로 바뀝니다(`tokens.css`).
- 콘텐츠는 `content-max`(1120px)에서 멈추고, 그보다 넓으면 여백만 늘어납니다. 긴 글은 `prose-max`(640px).
- `bp-tablet`·`bp-desktop`은 1.2 호환용 별칭으로, 각각 `bp-md`·`bp-lg`와 같습니다.

**레이아웃 도구**
- `Container`(`.bl-container`): 폭과 여백을 맞춥니다. 섹션마다 감쌉니다.
- `Grid`(`.bl-autogrid`): `columns={{ xs: 1, sm: 2, lg: 3 }}`처럼 단계별 열 수. 카드 목록은 기본으로 이걸 씁니다.
- 12열 그리드(`.bl-grid` + `.bl-span-4`, `.bl-span-md-6`, `.bl-span-lg-8`, `.bl-span-full`): 정교한 배치용. xs는 4열이므로 접두어 없는 칸은 4 이하로.
- 보이기·숨기기: `.bl-hide-from-lg`(lg부터 숨김), `.bl-hide-below-md`(md 미만에서 숨김).
- 코드에서 단계 확인: React `useBreakpoint()`, Svelte `breakpoint()`, 공통 `getBreakpoint()`·`isAtLeast("md")`·`onBreakpointChange(cb)`. 서버와 첫 렌더에서는 `null`이므로, 레이아웃은 되도록 CSS로 바꾸고 JS 단계 확인은 보조로 씁니다.

**컴포넌트 규칙**

| 항목 | xs · sm | md | lg · xl |
| --- | --- | --- | --- |
| 내비게이션 | 하단 `TabBar` + 위 `NavBar`(제목·액션만) | 같음 (`TabBar` 유지, `NavBar` 링크는 숨김) | `NavBar` 링크, `TabBar`는 스스로 숨음(`hideFrom="lg"`) |
| 확인·선택 창 | 아래에서 올라오는 시트(`Dialog`가 자동으로 시트 모양) | 가운데 `Dialog` | 가운데 `Dialog` |
| 제목 크기 | `display` 32/40 · `title-1` 26/34 · `title-2` 20/28 (변수가 바뀌어 MediaCard 제목·다이얼로그 제목도 함께 줄어듦) | `display` 40/48 · `title-1` 30/38 · `title-2` 22/30 | 같음 |
| 카드 목록 | 1열 | 2열 | 3–4열 |
| 표 | 가로 스크롤, 14px, 좁은 칸 여백 | 15px | 15px |
| 주 행동 | 엄지 영역(화면 아래 절반), `block` 버튼 | 콘텐츠 흐름 안 | 콘텐츠 흐름 안, 오른쪽 정렬 |

**입력 방식**
- 터치 기기(`pointer: coarse`)에서는 누르는 영역이 최소 `touch-min`(44px)이 됩니다. 보이는 크기는 그대로 두고 보이지 않는 영역만 넓힙니다. 달력 날짜는 칸을 키웁니다(달력 폭 348px 이상일 때).
- 마우스 호버 효과는 `hover: hover`인 기기에서만 켭니다. 호버에만 의존하는 정보(툴팁의 유일한 설명 등)를 두지 않습니다.
- 가로 모드 폰은 너비로 sm이 되지만 높이가 낮습니다. 시트와 다이얼로그는 높이 90%를 넘지 않게 하고 안쪽을 스크롤합니다.

## 모서리와 그림자

- `radius-sm` 10 · `radius-md` 16 · `radius-lg` 24 · `radius-xl` 32 · `radius-full` 캡슐.
- **종이는 직각, 거품만 둥글게.** 종이에 인쇄된 것(표, 코드, 사진·그림 틀) = `radius-paper`(0). 종이 위에 놓인 것(카드·입력창)과 떠 있는 것(크레마)만 둥급니다.
- 버튼·칩·스위치·탭바·내비게이션 바 = `radius-full`. 입력창·썸네일 = `radius-md`. 카드·패널·모달 = `radius-lg`. 바텀시트 위쪽 = `radius-xl`.
- 그림자는 세 개뿐입니다. 불투명 카드 `shadow-card`(거의 평면), 떠 있는 크레마 `shadow-crema`, 시트 `shadow-sheet`. 그 밖의 그림자는 만들지 않습니다. 데스크톱 모드가 더하는 그림자는 `shadow-crema-rich`·`shadow-crema-rich-hover`·`shadow-sheet-rich`(다크에서는 검정 기반)입니다.

### 인쇄물 표면 — `data-surface="print"` (3.2, 선택)

`<html data-surface="print">`를 켜면 "종이는 직각, 거품만 둥글게"를 카드와 입력창까지 넓힙니다. 켜지 않은 화면은 그대로입니다. 코드로는 `setSurface("print")`, 예시는 `examples/components/Print.html`입니다.

| 컴포넌트 | 인쇄물에서 |
| --- | --- |
| `Card` | 상자와 그림자 없이 위 먹색 2px 줄, 좌우 여백 0, 제목은 명조 |
| `TextField`·`Textarea`·`Select` | 아래 먹줄만. 오류는 `danger` 2px 줄과 "오류:" 문구 |
| `ListItem` 목록·`Accordion` | 표와 같은 위 2px·아래 1px 줄 |
| `Alert` | 왼쪽 3px 상태색 줄. 아이콘과 제목은 그대로 |
| `Checkbox` | 직각. 라디오는 원 |

- 버튼·칩·스위치·탭과 모든 크레마는 둥근 채로 둡니다. 직각 종이와 둥근 거품의 대비가 이 모양의 핵심입니다.
- **원칙 4의 예외**: 인쇄물에서는 카드 제목을 기사 제목으로 보아 명조로 씁니다.
- 다이얼로그·시트처럼 크레마 안에 든 컴포넌트는 원래 모양을 지킵니다. 바탕이 비치면 글자 대비가 떨어지기 때문입니다. 일부 영역만 되돌리려면 그 요소에 `data-surface="default"`를 겁니다.
- 글과 소개, 신청 화면에 어울립니다. 상자가 없어 경계가 약하므로 카드 사이는 `space-6` 이상 띄우고, 카드가 빽빽한 대시보드에는 기본 모양을 씁니다.

## 움직임

- 누를 때 `scale(0.97)`, 120ms.
- 크레마 패널·시트는 아래에서 올라오며 260ms `cubic-bezier(.2,.8,.2,1)`. 스위치 손잡이는 살짝 튕깁니다(`cubic-bezier(.3,1.4,.5,1)`).
- **크레마 고임**: 두꺼운 크레마가 뜰 때 캐러멜빛이 면 전체에서 위 가장자리 띠로 1.3초 동안 고입니다. 단번에 고이지 않고 띠로 모였다가 한 번 크게(16%), 한 번 작게(5%) 다시 번진 뒤 자리 잡는 출렁임 곡선(`--bl-crema-slosh`, `linear()`)을 씁니다. `linear()`를 모르는 브라우저는 0.9초 매끈한 곡선으로 고입니다. blurssism만의 움직임이라 다른 곳에 흉내 내지 않고, 블러 반경은 움직이지 않습니다.
- **동작에 반응하는 크레마**: 같은 고임이 동작에 따라 움직입니다. 크레마 버튼·아이콘 버튼은 마우스를 올리면 캐러멜빛이 조금 퍼지고(26%), 누르면 젓듯이 살짝 넘치게 퍼졌다가(90%) 손을 떼면 같은 출렁임 곡선으로 1.1초 동안 다시 띠로 고입니다. 내비바는 페이지 맨 위에서는 납작하게 붙어 있다가 스크롤하면 80px 동안 그림자를 얻어 떠오릅니다. 어느 동작에서도 블러 반경은 그대로입니다.
- `prefers-reduced-motion: reduce`에서는 이동 없이 투명도만 바꿉니다. 누를 때 줄어들기, 스위치 튕김, 진행 막대 전환, 데스크톱 모드의 떠오름, 포인터 빛도 끕니다.

## 상태와 접근성

- 포커스: `focus-ring` 2px 실선, 2px 간격. 모든 바탕과 크레마 위에서 3:1 이상입니다. `outline: none`만 남기지 않습니다.
- 비활성: `paper-sunken` 바탕 + `ink-subtle` 글자.
- 선택: `accent-soft` 바탕 + `accent-ink` 글자 + 굵기·밑줄·체크 중 하나 이상 (색만으로 구분하지 않음). 크레마 위의 선택 표시(탭, 내비게이션 링크)도 반투명 틴트가 아니라 불투명한 `accent-soft`를 씁니다.
- 고대비(강제 색상) 모드: 선택·켜짐 상태를 시스템 색(`Highlight`)으로 다시 그립니다. 대비 높이기(`prefers-contrast: more`)에서는 크레마가 불투명해집니다.
- 오류: `danger` 테두리 + "오류:"로 시작하는 문구.
- 아이콘만 있는 버튼에는 반드시 `aria-label`.

## 잔 자국

- blurssism의 장식 모티프는 종이에 남은 커피 링(`.bl-ring`) 하나입니다. 이미지 자리표시, 커버, 빈 화면에 쓰고 원·알약·점 격자 같은 추상 도형은 쓰지 않습니다.
- 한 면에 두 개까지, 글자를 올리지 않고 `aria-hidden`. 색은 `accent-ink`(기본) 또는 `deco`(`.bl-ring-deco`).
- 크레마 밑으로 자국이나 글줄이 지나가게 두면 블러레마가 무엇을 하는지 보입니다.

## 아이콘

- 24×24 그리드, 1.75px 선, 둥근 끝과 이음의 라인 아이콘. 색은 `currentColor`.
- 기본 14종은 `Icon` 컴포넌트에 들어 있습니다. 더 필요하면 같은 규칙의 **Lucide**(`strokeWidth={1.75}`)를 씁니다.
- 채운 아이콘은 선택·눌림 상태에만 씁니다. 이모지를 아이콘 대신 쓰지 않습니다.

## 로고와 표식

- **blurssism 마크** (`logos/blurssism-mark.svg`, 다크 바탕용 `blurssism-mark-dark.svg`): 에스프레소색 원 위에 반투명 크레마 판이 겹쳐 그 아래가 흐려지는 모양으로, 시스템의 원칙 "떠 있는 것만 크레마로"를 그대로 그렸습니다. 최소 크기 24px, 주변 여백은 마크 높이의 1/4.
- **워드마크**: 마크 오른쪽에 `space-2` 간격으로 "blurssism"을 `--font-serif` 700, 자간 −0.02em, 소문자로 씁니다. 글자는 이미지로 굳히지 않고 실제 글자로 둡니다.
- **caffeinecat 표식** (`logos/caffeinecat-mark.svg`, 다크용 `caffeinecat-mark-dark.svg`): 이 시스템을 만든 caffeinecat의 서명입니다. 커피를 좋아하는 고양이 귀 소녀의 얼굴을 동그랗게 자른 그림이에요(전신 그림은 `logos/caffeinecat.webp`). 푸터나 크레딧에 `caption` 크기 글자 "made by caffeinecat"과 함께 16–24px로 둡니다. 제품 로고 자리에 쓰지 않습니다.
- 마크 색을 바꾸거나, 늘리거나, 그림자·그라디언트를 더하지 않습니다. 바탕이 어두우면 `-dark` 파일을 씁니다.

## 코드에서 쓰기

- **설치**: `npm install @caffeinecatkr/blurssism` (GitHub: leeuc10/blurssism). CDN은 `https://cdn.jsdelivr.net/npm/@caffeinecatkr/blurssism/dist/`.
- **React (Vite·Next.js 등)**: `import { Button, Dialog } from "@caffeinecatkr/blurssism"`와 `import "@caffeinecatkr/blurssism/fonts.css"`, `import "@caffeinecatkr/blurssism/tokens.css"`, `import "@caffeinecatkr/blurssism/bundle.css"`. Next.js App Router의 서버 컴포넌트 파일에서도 그릴 수 있지만, `onClick`·`render` 같은 함수 props는 `"use client"` 파일 안에서 넘깁니다. 빌드 도구가 없으면 React UMD 다음에 `dist/bundle.js`를 불러 `window.Blurssism`으로 씁니다. Svelte 5는 `import { Button } from "@caffeinecatkr/blurssism/svelte"`(바인딩·스니펫 지원). 컴포넌트는 38개입니다.
  - 행동: `Button`, `IconButton`, `Link`
  - 입력: `TextField`, `Textarea`, `Select`, `Checkbox`, `RadioGroup`, `Switch`, `Chip`, `SegmentedControl`, `Calendar`, `PalettePicker`
  - 레이아웃: `Container`, `Grid`, `Tabs`, `Accordion`, `Pagination`
  - 콘텐츠: `Card`, `MediaCard`, `ListItem`, `Table`, `Avatar`, `Icon`
  - 상태: `Badge`, `Alert`, `Progress`, `Skeleton`, `EmptyState`
  - 탐색·오버레이: `NavBar`, `TabBar`, `Drawer`, `Sheet`, `Dialog`, `Popover`, `Menu`, `Toast`(+ `ToastProvider`·`useToast`, Svelte `toast`·`Toaster`), `Tooltip`
  - 유틸리티: `setPalette()`, `getPalette()`, `palettes`, `setSurface()`, `getSurface()`, `setRoast()`, `getRoast()`, `setTheme()`, `getTheme()`, `useBreakpoint()`(React) / `breakpoint()`(Svelte), `getBreakpoint()`, `isAtLeast()`, `onBreakpointChange()`, `breakpoints`, `applyCremaPreference()`, `setCremaMode()`, `getCremaMode()`, `isDesktopCapable()`, `shouldReduceCrema()`, `createPalette()`, `applyBrandColor()`, `paletteToCss()`, `contrastRatio()`, `setLocale()`·`getLocale()`·`onLocaleChange()`, `probeCremaCost()`, `checkCrema()`·`auditCrema()`. 프레임워크 없이는 `@caffeinecatkr/blurssism/utils`.

  각 props는 `dist/index.d.ts`에 있습니다. 앱 루트에 `class="bl-root"`를 둡니다.
- **CSS만(HTML·Vue 등)**: `dist/fonts.css`, `dist/tokens.css`, `dist/bundle.css`만 불러와 같은 클래스(`bl-btn bl-btn-primary`, `bl-crema`, `bl-list` …)를 씁니다.
- **Tailwind**: `tailwind.config.js`에 `presets: [require("@caffeinecatkr/blurssism/tailwind")]`를 넣고 `tokens.css`를 함께 불러옵니다. 크레마는 `.bl-crema` / `.bl-crema-thick` 클래스로 씁니다.
- **네이티브 앱(SwiftUI·Compose·Flutter)**: `dist/tokens.json`의 값을 그대로 옮깁니다. 얇은 크레마는 플랫폼 블러(iOS `.ultraThinMaterial`, Android `RenderEffect` blur) 위에 `crema-fill`과 위쪽 크레마 그라디언트를 겹쳐 블러레마에 가깝게 맞춥니다.
- 다크 모드는 `<html data-theme="dark">`, 팔레트는 `<html data-palette="matcha">`로 전환합니다.
- 실제 조합 예시는 `AppScreen`(모바일 설정 화면), `WebLanding`(웹 랜딩), `Palettes`(팔레트 14종), `Blurema`(크레마 층과 모드), `BrandColor`(브랜드색 팔레트), `Responsive`(반응형 규칙) 카드를 참고합니다.

---

blurssism · made by **caffeinecat**

## 문의

질문, 제안, 협업 문의는 **leeunchan10@gmail.com**(caffeinecat)으로 보내 주세요. 버그는 [GitHub 이슈](https://github.com/leeuc10/blurssism/issues)에 남겨 주시면 가장 빨리 볼 수 있어요.
