import { useEffect, useState } from 'react';
import type { SensationName } from '../components';

/**
 * 화면 주소 (02 결정 D3). GitHub Pages에서 새로고침해도 깨지지 않게 `#` 주소를 씁니다.
 *   #/                         홈
 *   #/explore?sense=…&point=…  감각 탐색 (고른 감각, 펼친 혈자리)
 *   #/dex, #/dex/답답함         감각 도감 목록 / 상세
 *   #/archive, #/archive/소화-불편  보관함 / 폴더 상세
 *   #/components               컴포넌트 미리보기 (개발용)
 */
export type Route =
  | { name: 'home' }
  | { name: 'explore'; sense?: string; point?: string }
  | { name: 'dex' }
  | { name: 'dexDetail'; sensation: string }
  | { name: 'archive' }
  | { name: 'folder'; slug: string }
  | { name: 'components' }
  | { name: 'notFound' };

export function parseHash(hash: string): Route {
  const raw = hash.replace(/^#/, '') || '/';
  const [path, query = ''] = raw.split('?');
  const params = new URLSearchParams(query);
  const parts = path.split('/').filter(Boolean).map((p) => decodeURIComponent(p));

  if (parts.length === 0) return { name: 'home' };
  const [first, second] = parts;
  if (first === 'explore' && !second)
    return { name: 'explore', sense: params.get('sense') ?? undefined, point: params.get('point') ?? undefined };
  if (first === 'dex') return second ? { name: 'dexDetail', sensation: second } : { name: 'dex' };
  if (first === 'archive') return second ? { name: 'folder', slug: second } : { name: 'archive' };
  if (first === 'components' && !second) return { name: 'components' };
  return { name: 'notFound' };
}

/** 주소 만들기 */
export const to = {
  home: () => '#/',
  explore: (sense?: string, point?: string) => {
    const q = new URLSearchParams();
    if (sense) q.set('sense', sense);
    if (point) q.set('point', point);
    const s = q.toString();
    return `#/explore${s ? `?${s}` : ''}`;
  },
  dex: () => '#/dex',
  dexDetail: (s: SensationName) => `#/dex/${encodeURIComponent(s)}`,
  archive: () => '#/archive',
  folder: (slug: string) => `#/archive/${encodeURIComponent(slug)}`,
};

/*
  뒤로가기 (02 결정 D4): 앱 안에서 이동해 온 경우에만 브라우저 뒤로가기를 쓰고,
  주소로 바로 들어와서 돌아갈 곳이 없으면 상위 화면으로 갑니다.
  history.state에 '앱 안에서 몇 번째 화면인지'를 적어 둡니다.
*/
type NavState = { depth: number } | null;
let lastDepth = 0;

function markEntry() {
  const state = history.state as NavState;
  if (state && typeof state.depth === 'number') {
    lastDepth = state.depth;
  } else {
    lastDepth = lastDepth + 1;
    history.replaceState({ depth: lastDepth }, '');
  }
}

export function navigate(href: string, options: { replace?: boolean } = {}) {
  if (options.replace) {
    history.replaceState({ depth: lastDepth }, '', href);
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  } else {
    location.hash = href.replace(/^#/, '');
  }
}

export function goBack(fallback: string) {
  const state = history.state as NavState;
  if (state && state.depth > 0) history.back();
  else navigate(fallback, { replace: true });
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => {
    // 첫 화면은 0번째
    if (!(history.state as NavState)) history.replaceState({ depth: 0 }, '');
    lastDepth = (history.state as { depth: number }).depth;
    return parseHash(location.hash);
  });

  useEffect(() => {
    const onChange = () => {
      markEntry();
      setRoute(parseHash(location.hash));
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  return route;
}
