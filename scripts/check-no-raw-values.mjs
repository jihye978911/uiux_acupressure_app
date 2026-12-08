// 컴포넌트 코드에 헥사 코드·rgb()·임의 px 값·Atomic 토큰이 직접 들어갔는지 검사합니다.
// 허용: tokens.css(자동 생성), component-sizes.css(Figma 미등록 값 모음), 0
// 실행: npm run check:tokens
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const ALLOW = new Set(['src/styles/tokens.css', 'src/styles/component-sizes.css']);
const RULES = [
  { name: '헥사 코드', re: /#[0-9a-fA-F]{3,8}\b/g },
  { name: 'rgb()/hsl()', re: /\b(?:rgba?|hsla?)\s*\(/g },
  { name: '임의 px·rem·em 값', re: /(?<![\w-])(?!0(?:px|rem|em)\b)\d*\.?\d+(?:px|rem|em)\b/g },
  { name: 'Atomic 토큰 직접 사용 (Semantic을 써야 함)', re: /var\(--(?:brown|black|green|yellow|orange|red|neutral)-\d{3}\)/g },
];

const files = [];
const walk = (dir) => {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(css|tsx?|jsx?)$/.test(f)) files.push(p);
  }
};
walk(join(root, 'src'));

let problems = 0;
for (const file of files) {
  const rel = relative(root, file).replace(/\\/g, '/');
  if (ALLOW.has(rel)) continue;
  const lines = readFileSync(file, 'utf8').split('\n');
  lines.forEach((line, i) => {
    // SVG path 데이터(d=, viewBox) 안의 숫자는 도형 좌표라 검사하지 않음
    if (/\b(d|viewBox)=|const lid/.test(line)) return;
    for (const { name, re } of RULES) {
      for (const m of line.matchAll(re)) {
        problems++;
        console.log(`${rel}:${i + 1}  ${name}: ${m[0]}`);
      }
    }
  });
}
console.log(problems === 0 ? `통과: ${files.length}개 파일에서 직접 넣은 색·크기 값 없음` : `실패: ${problems}곳`);
process.exit(problems === 0 ? 0 : 1);
