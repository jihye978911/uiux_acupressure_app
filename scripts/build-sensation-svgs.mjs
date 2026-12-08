// Figma에서 내보낸 감각 그림 SVG의 색을 CSS 변수(토큰)로 바꿔 src/assets/sensations/에 저장합니다.
// 입력: figma-exports/sensations/{감각}.svg (Sensation Visual Size=Large), 답답함-Home.svg (Size=Home)
// 실행: npm run sensations
import { mkdirSync, readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const inDir = join(root, 'figma-exports/sensations');
const outDir = join(root, 'src/assets/sensations');
const tokens = JSON.parse(readFileSync(join(root, 'tokens/figma-variables.json'), 'utf8'));

// Figma에서 이 그림들에 연결된 Semantic 변수. 색 속성마다 이 순서로 맞는 것을 찾습니다. (헥사 값은 토큰 파일에서 찾음)
const CANDIDATES = {
  fill: ['Surface/Neutral/Secondary', 'Surface/Brand/Tertiary', 'Surface/Brand/Secondary', 'Surface/Neutral/InverseStrong'],
  stroke: ['Border/Neutral/Inverse', 'Surface/Brand/Tertiary', 'Surface/Brand/Secondary'],
  'stop-color': ['Surface/Neutral/Secondary', 'Surface/Brand/Tertiary', 'Surface/Brand/Secondary'],
  'flood-color': ['Surface/Brand/Tertiary', 'Surface/Neutral/Secondary'],
};

const semantic = Object.fromEntries(tokens.semantic.colors.map(([name, target, opacity, css]) => [name, { target, opacity, css }]));
const hexOf = (name) => {
  const s = semantic[name];
  return s && s.opacity === null ? tokens.atomic.colors[s.target].toUpperCase() : null;
};
const varFor = (attr, hex) => {
  for (const name of CANDIDATES[attr] ?? []) if (hexOf(name) === hex.toUpperCase()) return `var(${semantic[name].css})`;
  return null;
};

if (!existsSync(inDir)) {
  console.log(`입력 폴더가 없습니다: figma-exports/sensations — README를 보고 Figma에서 내보낸 SVG를 넣어 주세요.`);
  process.exit(0);
}
mkdirSync(outDir, { recursive: true });

const unknown = [];
let count = 0;
for (const file of readdirSync(inDir).filter((f) => f.endsWith('.svg'))) {
  const svg = readFileSync(join(inDir, file), 'utf8');
  // 태그마다 색 속성을 style로 옮김 (SVG 속성에는 var()를 쓸 수 없어서 style로 넣어야 함)
  const out = svg.replace(/<([a-zA-Z]+)([^>]*?)(\/?)>/g, (tag, name, attrs, selfClose) => {
    const styles = [];
    let rest = attrs.replace(/\s(fill|stroke|stop-color|flood-color)="(#[0-9a-fA-F]{6})"/g, (m, attr, hex) => {
      const v = varFor(attr, hex);
      if (!v) { unknown.push(`${file}: ${attr}=${hex}`); return m; }
      styles.push(`${attr}:${v}`);
      return '';
    });
    if (!styles.length) return tag;
    const existing = rest.match(/\sstyle="([^"]*)"/);
    if (existing) rest = rest.replace(existing[0], ` style="${existing[1].replace(/;?$/, ';')}${styles.join(';')}"`);
    else rest += ` style="${styles.join(';')}"`;
    return `<${name}${rest}${selfClose}>`;
  });
  writeFileSync(join(outDir, file), out);
  count++;
}

if (unknown.length) {
  console.log('토큰으로 바꾸지 못한 색이 있습니다. Figma에서 해당 색이 어느 변수에 연결됐는지 확인해 CANDIDATES에 추가하세요.');
  unknown.forEach((u) => console.log('  ' + u));
  process.exit(1);
}
console.log(`감각 그림 ${count}개를 토큰 색으로 변환했습니다 → src/assets/sensations/`);
