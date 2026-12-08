// Figma 변수(tokens/figma-variables.json) → CSS Variables(src/styles/tokens.css)
// 실행: npm run tokens
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const src = JSON.parse(readFileSync(resolve(root, 'tokens/figma-variables.json'), 'utf8'));

// Atomic은 Figma에 코드 이름이 없어서 이름을 그대로 바꿔 씀: "Brown 100" → --brown-100
const atomicVar = (name) => `--${name.toLowerCase().replace(/\s+/g, '-')}`;

// Figma 글꼴 스타일 이름 → CSS font-weight
const WEIGHT = { Bold: 700, SemiBold: 600, Regular: 400 };
// 폰트가 없는 환경을 위한 대체 글꼴
const FALLBACK = { MaruBuriOTF: '"MaruBuri", serif', 'NanumHuman OTF': '"NanumHuman", sans-serif' };

const semanticByName = Object.fromEntries(src.semantic.colors.map(([n, , , css]) => [n, css]));
const typoByName = Object.fromEntries(
  [...src.typography.families, ...src.typography.styles, ...src.typography.numbers].map(([n, , css]) => [n, css]),
);

const lines = [];
const out = (s = '') => lines.push(s);

out('/* 이 파일은 scripts/build-tokens.mjs가 자동으로 만듭니다. 직접 고치지 말고 Figma 변수를 바꾼 뒤 다시 생성하세요. */');
out(`/* 출처: ${src.$source} */`);
out(':root {');

out(`  /* ── Atomic (Figma: Atomic / ${src.atomic.mode}) — 화면에서 직접 쓰지 않는 원시값 ── */`);
for (const [name, hex] of Object.entries(src.atomic.colors)) out(`  ${atomicVar(name)}: ${hex};`);

out('');
out(`  /* ── Semantic (Figma: Semantic / ${src.semantic.mode}) — 모두 Atomic을 참조 ── */`);
for (const [name, target, opacity, css] of src.semantic.colors) {
  const ref = `var(${atomicVar(target)})`;
  const value = opacity === null ? ref : `color-mix(in srgb, ${ref} ${opacity}%, transparent)`;
  out(`  ${css}: ${value}; /* ${name} → ${target}${opacity === null ? '' : ` @${opacity}%`} */`);
}

out('');
out(`  /* ── Dimension (Figma: Dimension / ${src.dimension.mode}) ── */`);
for (const [name, value, css] of src.dimension.values) out(`  ${css}: ${value}px; /* ${name} */`);

out('');
out(`  /* ── Typography (Figma: Typography / ${src.typography.mode}) ── */`);
for (const [name, family, css] of src.typography.families)
  out(`  ${css}: "${family}", ${FALLBACK[family] ?? 'sans-serif'}; /* ${name} */`);
for (const [name, style, css] of src.typography.styles) out(`  ${css}: ${WEIGHT[style]}; /* ${name} = "${style}" */`);
for (const [name, value, css] of src.typography.numbers) out(`  ${css}: ${value}px; /* ${name} */`);

out('');
out('  /* ── Effect styles (Figma: 효과 스타일) ── */');
for (const [name, x, y, blur, spread, colorVar] of src.effectStyles) {
  const css = `--${name.toLowerCase().replace(/\//g, '-')}`;
  out(`  ${css}: ${x}px ${y}px ${blur}px ${spread}px var(${semanticByName[colorVar]}); /* ${name} */`);
}
out('}');

out('');
out('/* ── Text styles (Figma: 텍스트 스타일) — 모두 Typography 변수를 참조 ── */');
for (const [name, family, style, size, lh] of src.textStyles) {
  out(`.text-${name.toLowerCase()} {`);
  out(`  font-family: var(${typoByName[family]});`);
  out(`  font-weight: var(${typoByName[style]});`);
  out(`  font-size: var(${typoByName[size]});`);
  out(`  line-height: var(${typoByName[lh]});`);
  out(`  letter-spacing: var(${typoByName['Font/LetterSpacing/Default']});`);
  out('}');
}

writeFileSync(resolve(root, 'src/styles/tokens.css'), lines.join('\n') + '\n');
console.log(`tokens.css 생성: Atomic ${Object.keys(src.atomic.colors).length}, Semantic ${src.semantic.colors.length}, Dimension ${src.dimension.values.length}, Typography ${src.typography.families.length + src.typography.styles.length + src.typography.numbers.length}, Effect ${src.effectStyles.length}, Text style ${src.textStyles.length}`);
