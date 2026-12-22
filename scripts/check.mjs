// blurssism 대비 검사 · © caffeinecat · MIT
// 모든 팔레트 × 라이트·다크에서 글자와 조작 요소의 대비가 WCAG 기준을 넘는지 확인합니다.
// 불투명한 바탕(paper 등)과, 반투명한 크레마 면(뒤가 검정·흰색인 최악의 경우)을 모두 검사합니다.
// `node scripts/check.mjs` — 하나라도 미달이면 종료 코드 1.
import { readFileSync } from "node:fs";

const tokens = JSON.parse(readFileSync(new URL("../src/tokens.json", import.meta.url), "utf8"));
const lum = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
// sRGB → CIE Lab(D65) → 두 색의 CIE76 ΔE. 색이 "같아 보이는지"를 볼 때 씁니다(대비는 밝기만 봅니다).
const lab = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  const xyz = [(0.4124 * r + 0.3576 * g + 0.1805 * b) / 0.95047, 0.2126 * r + 0.7152 * g + 0.0722 * b, (0.0193 * r + 0.1192 * g + 0.9505 * b) / 1.08883]
    .map((v) => (v > 0.008856 ? Math.cbrt(v) : 7.787 * v + 16 / 116));
  return [116 * xyz[1] - 16, 500 * (xyz[0] - xyz[1]), 200 * (xyz[1] - xyz[2])];
};
const deltaE = (a, b) => Math.hypot(...lab(a).map((v, i) => v - lab(b)[i]));

const base = (theme) => Object.fromEntries(tokens.color.tokens
  .filter((t) => typeof t.value === "object" || /^#/.test(t.value))
  .map((t) => [t.name, typeof t.value === "string" ? t.value : t.value[theme]]));

// [글자/표시, 바탕, 최소 대비]
const PAIRS = [
  ["ink", "paper", 4.5], ["ink", "paper-raised", 4.5], ["ink", "paper-sunken", 4.5],
  ["ink-muted", "paper", 4.5], ["ink-muted", "paper-raised", 4.5], ["ink-muted", "paper-sunken", 4.5],
  ["ink-subtle", "paper", 4.5], ["ink-subtle", "paper-raised", 4.5], ["ink-subtle", "paper-sunken", 4.5],
  ["line-strong", "paper", 3], ["line-strong", "paper-raised", 3],
  ["focus-ring", "paper", 3], ["focus-ring", "paper-raised", 3],
  ["positive", "paper", 4.5], ["positive", "positive-soft", 4.5],
  ["warning", "paper", 4.5], ["warning", "warning-soft", 4.5],
  ["danger", "paper", 4.5], ["danger", "danger-soft", 4.5], ["info", "paper", 4.5],
  ["on-accent", "accent", 4.5], ["accent-ink", "accent-soft", 4.5], ["accent-ink", "paper", 4.5],
  ["accent-ink", "paper-raised", 4.5], ["ink", "accent-soft", 4.5], ["accent", "paper", 3], ["accent", "paper-raised", 3],
];

let fails = 0, checks = 0;
for (const p of tokens.palettes.list) {
  for (const theme of ["light", "dark"]) {
    const c = { ...base(theme), ...Object.fromEntries(Object.entries(p.values[theme]).filter(([, v]) => v.startsWith("#"))) };
    const worst = [];
    // 2.0: 링크·활성 글자(accent-ink)가 본문(ink)과 색으로 구분돼야 합니다(CIE76 ΔE 12 이상. 밝기만 보는 대비로는 색조 차이를 못 잡습니다).
    // 그래파이트는 단색 팔레트라 예외(굵기·밑줄로 구분). 1.6.3의 블랙은 ΔE 11.9(라이트)·8.6(다크), 지금은 31·36입니다.
    checks++;
    if (p.id !== "graphite" && deltaE(c["accent-ink"], c.ink) < 12) { fails++; console.log(`✗ ${p.id}/${theme}: accent-ink가 ink와 거의 같아요 (ΔE ${deltaE(c["accent-ink"], c.ink).toFixed(1)} < 12)`); }
    for (const [fg, bg, min] of PAIRS) {
      checks++;
      const r = ratio(c[fg], c[bg]);
      if (r < min) { fails++; console.log(`✗ ${p.id}/${theme}: ${fg} on ${bg} = ${r.toFixed(2)} (< ${min})`); }
      worst.push(r / min);
    }
    console.log(`✓ ${p.id.padEnd(9)} ${theme.padEnd(5)} on-accent ${ratio(c["on-accent"], c.accent).toFixed(1)}:1 · accent-ink ${ratio(c["accent-ink"], c["accent-soft"]).toFixed(1)}:1 · 최저 여유 ${Math.min(...worst).toFixed(2)}×`);
  }
}
// 브랜드색 팔레트: 색상환 전체와 극단값(흰색·검정·회색·형광)으로 만들어도 같은 기준을 넘는지
const { createPalette } = await import("../dist/utils.mjs");
const samples = ["#ffffff", "#000000", "#808080", "#ffff00", "#00ff00", "#00ffff", "#ff0000", "#ff5a1f", "#fee500", "#03c75a", "#1877f2", "#e1306c", "#7a4524"];
for (let hue = 0; hue < 360; hue += 15) for (const [sat, lig] of [[90, 50], [60, 30], [40, 75], [100, 85], [20, 15]]) {
  const f = (n) => { const k = (n + hue / 30) % 12, a = (sat / 100) * Math.min(lig / 100, 1 - lig / 100); return Math.round(255 * (lig / 100 - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))); };
  samples.push("#" + [f(0), f(8), f(4)].map((v) => v.toString(16).padStart(2, "0")).join(""));
}
let brandFails = 0;
for (const color of samples) {
  const p = createPalette(color);
  for (const theme of ["light", "dark"]) {
    const c = { ...base(theme), ...p.values[theme] };
    for (const [fg, bg, min] of PAIRS) {
      checks++;
      if (ratio(c[fg], c[bg]) < min) { fails++; brandFails++; console.log(`✗ brand ${color}/${theme}: ${fg} on ${bg} = ${ratio(c[fg], c[bg]).toFixed(2)} (< ${min})`); }
    }
  }
}
console.log(`✓ 브랜드색 ${samples.length}개로 만든 팔레트${brandFails ? ` — ${brandFails}개 미달` : " 모두 통과"}`);

// 배경: 내장 배경 × 내장 팔레트, 그리고 아무 색으로 만든 배경 × 내장 팔레트·브랜드색 팔레트
const { createBackground } = await import("../dist/utils.mjs");
let bgFails = 0;
const checkOn = (label, bgValues, palValues) => {
  for (const theme of ["light", "dark"]) {
    const c = { ...base(theme), ...bgValues[theme], ...Object.fromEntries(Object.entries(palValues[theme]).filter(([, v]) => v.startsWith("#"))) };
    for (const [fg, bg, min] of PAIRS) {
      checks++;
      if (ratio(c[fg], c[bg]) < min) { fails++; bgFails++; console.log(`✗ ${label}/${theme}: ${fg} on ${bg} = ${ratio(c[fg], c[bg]).toFixed(2)} (< ${min})`); }
    }
  }
};
for (const b of tokens.backgrounds.list) for (const p of tokens.palettes.list) checkOn(`배경 ${b.id} × ${p.id}`, b.values, p.values);
const bgSamples = ["#ffffff", "#000000", "#808080", "#f2f2f2", "#1e1e1e", "#ff0000", "#00ff00", "#0000ff", "#fef3c7", "#f5f0ff", "#0f172a", "#e0f2fe"];
for (let hue = 0; hue < 360; hue += 30) for (const [sat, lig] of [[30, 95], [60, 50], [20, 10]]) {
  const f = (n) => { const k = (n + hue / 30) % 12, a = (sat / 100) * Math.min(lig / 100, 1 - lig / 100); return Math.round(255 * (lig / 100 - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))); };
  bgSamples.push("#" + [f(0), f(8), f(4)].map((v) => v.toString(16).padStart(2, "0")).join(""));
}
for (const color of bgSamples) {
  const b = createBackground(color);
  for (const p of tokens.palettes.list) checkOn(`배경 ${color} × ${p.id}`, b.values, p.values);
  for (const brand of ["#ff5a1f", "#1877f2", "#fee500", "#808080"]) checkOn(`배경 ${color} × 브랜드 ${brand}`, b.values, createPalette(brand, { background: b }).values);
}
console.log(`✓ 배경 ${tokens.backgrounds.list.length}종과 배경색 ${bgSamples.length}개${bgFails ? ` — ${bgFails}개 미달` : " 모두 통과"}`);

// ── 크레마 위 글자 ─────────────────────────────
// 크레마는 반투명이라 뒤에 무엇이 오느냐에 따라 바탕색이 바뀝니다. 브라우저처럼 sRGB에서 층을 차례로 겹쳐
// (뒤 → 채움 → 거품 결(평균) → 크레마 띠 → 데스크톱 모드의 포인터 빛) 뒤가 완전한 검정·흰색일 때의 바탕을 구합니다.
// 기준: 얇은 크레마 위 ink, 두꺼운 크레마 위 ink와 crema-ink-muted가 4.5:1 이상.
const mat = (n, th) => { const t = [...tokens.color.tokens, ...tokens.material.tokens].find((x) => x.name === n); return typeof t.value === "string" ? t.value : t.value[th]; };
const rgbaOf = (str) => { const v = str.match(/rgba?\(([^)]+)\)/)[1].split(",").map(Number); return [v.slice(0, 3), v[3] ?? 1]; };
const pct = (str) => parseFloat(str) / 100;
const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const hexOf = (c) => "#" + c.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("");
const over = (bg, c, a) => bg.map((v, i) => v * (1 - a) + c[i] * a);
const grainOf = (th, src) => {   // feColorMatrix의 색과 알파(노이즈 평균 0.5)
  const m = decodeURIComponent(src || mat("crema-grain", th)).match(/values='([^']+)'/)[1].split(/\s+/).map(Number);
  return [[m[4], m[9], m[14]].map((v) => v * 255), m[18] * 0.5];
};
// color 블렌드(W3C): 위 색의 색조·채도에 아래 색의 밝기(Lum)를 씁니다
const LUM = (c) => 0.3 * c[0] + 0.59 * c[1] + 0.11 * c[2];
const setLum = (c, l) => {
  const d = l - LUM(c), x = c.map((v) => v + d), L = LUM(x), n = Math.min(...x), m = Math.max(...x);
  return x.map((v) => (n < 0 ? L + ((v - L) * L) / (L - n) : m > 255 ? L + ((v - L) * (255 - L)) / (m - L) : v));
};
// 3.2: 진한 로스팅(data-roast="dark")의 세기는 bundle.css에서 읽습니다. 띠는 위에서 10px 지점(0.14 × 맨 위 + 0.86 × lip),
// 글자가 시작될 수 있는 가장 진한 곳에서 재고, 크레마 버튼에 마우스를 올려 캐러멜빛이 26% 퍼진 상태도 함께 봅니다.
const roastCss = readFileSync(new URL("../src/bundle.css", import.meta.url), "utf8").match(/\[data-roast="dark"\] \{ --crema-roast: ([\d.]+); --crema-roast-grain: (\d+)%; --bl-crema-pour: ([\d.]+); \}/);
if (!roastCss) throw new Error("bundle.css에서 data-roast=dark 값을 찾지 못했습니다");
const ROASTS = [["기본", 1, 0, 1], ["진하게", +roastCss[1], roastCss[2] / 100, +roastCss[3]]];
let cremaFails = 0, cremaChecks = 0, cremaWorst = Infinity;
// crema: 배경을 바꿨을 때의 { "crema-fill", "crema-fill-strong", "crema-grain" } (적응형 블러레마)
function checkCremaText(label, values, theme, crema) {
  const tint = over(rgb(values.accent), rgb(values.deco), pct(mat("crema-tint-mix", theme)));
  const [grainC, grainA] = grainOf(theme, crema && crema["crema-grain"]);
  const lip = pct(mat("crema-band-lip", theme)), low = pct(mat("crema-band-low", theme));
  const light = pct(mat("crema-light-strength", theme)), pointer = 1 - (1 - light) * (1 - light / 2);
  const ink = base(theme).ink, muted = base(theme)["crema-ink-muted"];
  for (const [surface, token, texts] of [["얇은", "crema-fill", [["ink", ink]]], ["두꺼운", "crema-fill-strong", [["ink", ink], ["crema-ink-muted", muted]]]]) {
    // 1.6.2: 채움에 팔레트 장식색을 crema-fill-tint만큼 섞습니다(color-mix, 알파를 곱한 채로 섞음)
    const [fc0, fa0] = rgbaOf((crema && crema[token]) || mat(token, theme)), mixP = pct((crema && crema["crema-fill-tint"]) || mat("crema-fill-tint", theme)), deco = rgb(values.deco);
    const fa = fa0 * (1 - mixP) + mixP, fc = fc0.map((v, i) => (v * fa0 * (1 - mixP) + deco[i] * mixP) / fa);
    for (const [roast, rim, roastGrain, pour] of ROASTS) for (const mode of ["on", "rich"]) for (const back of [[0, 0, 0], [255, 255, 255]]) {
      const a = mode === "rich" && token === "crema-fill" ? fa * pct(mat("crema-rich-fill", theme)) : fa;
      let under = over(over(back, fc, a), grainC, grainA);
      // 1.6.3: 거품 결 위 장식색 층(color 블렌드, 세기 crema-grain-tint). 아래 층이 불투명하지 않은 만큼은 그냥 덮입니다.
      const gt = pct(mat("crema-grain-tint", theme)) + roastGrain;
      if (gt) { const dk = deco.map((v) => v * 0.6), B = setLum(dk, LUM(under)); under = under.map((v, i) => (1 - gt) * v + gt * ((1 - a) * dk[i] + a * B[i])); }
      const bands = [lip, low]; if (mode === "rich") bands.push(1 - (1 - lip) * (1 - pointer));
      if (rim > 1) {
        const text = pct(mat("crema-band-top", theme)) * rim * 0.14 + lip * 0.86;
        bands.push(text);
        if (token === "crema-fill") bands.push(1 - (1 - text) * (1 - 0.26 * 0.24 * pour));
        if (mode === "rich") bands.push(1 - (1 - text) * (1 - pointer));
      }
      for (const ta of bands) {
        const bg = hexOf(over(under, tint, ta));
        for (const [name, color] of texts) {
          cremaChecks++; checks++;
          const r = ratio(color, bg);
          cremaWorst = Math.min(cremaWorst, r);
          if (r < 4.5) { cremaFails++; fails++; console.log(`✗ ${label}/${theme}/${mode}/${roast}: ${surface} 크레마(뒤 ${back[0] ? "흰색" : "검정"}) 위 ${name} = ${r.toFixed(2)} (< 4.5)`); }
        }
      }
    }
  }
}
for (const p of tokens.palettes.list) for (const theme of ["light", "dark"]) checkCremaText(p.id, p.values[theme], theme);
for (const color of samples) { const p = createPalette(color); for (const theme of ["light", "dark"]) checkCremaText("brand " + color, p.values[theme], theme); }
// 적응형 블러레마: 내장 배경과 배경색 샘플마다 크레마 채움·결이 바뀌어도 같은 기준을 넘는지
const { backgroundCrema } = await import("../dist/utils.mjs");
for (const b of [...tokens.backgrounds.list, ...bgSamples.map((c) => createBackground(c))]) {
  const crema = backgroundCrema(b), label = "배경 " + (b.source || b.id);
  for (const p of tokens.palettes.list) for (const theme of ["light", "dark"]) checkCremaText(`${label} × ${p.id}`, p.values[theme], theme, crema[theme]);
}
console.log(`✓ 크레마 위 글자 ${cremaChecks}개 조합${cremaFails ? ` — ${cremaFails}개 미달` : ` 모두 통과 (최저 ${cremaWorst.toFixed(2)}:1)`}`);
console.log(fails ? `\n${fails}/${checks} 미달` : `\n${checks}개 조합 모두 통과`);
process.exit(fails ? 1 : 0);
