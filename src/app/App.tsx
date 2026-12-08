import { useEffect, useState } from 'react';
import { ComponentPreview } from '../preview/ComponentPreview';
import { INITIAL_FOLDERS, slugify, type Folder } from './data';
import { useRoute, type Route } from './router';
import { Archive } from './screens/Archive';
import { Dex, DexDetail } from './screens/Dex';
import { Explore } from './screens/Explore';
import { FolderDetail } from './screens/FolderDetail';
import { Home } from './screens/Home';
import { NotFound } from './screens/NotFound';

/** 화면이 바뀔 때마다 다시 그려서 0.2초 나타남 효과가 다시 돌게 하는 열쇠 (태그·혈자리만 바뀐 감각 탐색은 제외) */
const screenKey = (r: Route) => {
  switch (r.name) {
    case 'dexDetail':
      return `dex/${r.sensation}`;
    case 'folder':
      return `folder/${r.slug}`;
    default:
      return r.name;
  }
};

export function App() {
  const route = useRoute();
  // 새로 만든 폴더는 새로고침 전까지 유지 (02 결정 D6: 저장소 없음)
  const [folders, setFolders] = useState<Folder[]>(INITIAL_FOLDERS);

  const key = screenKey(route);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [key]);

  const createFolder = (name: string) =>
    setFolders((prev) => {
      const base = slugify(name);
      let slug = base;
      for (let n = 2; prev.some((f) => f.slug === slug); n++) slug = `${base}-${n}`;
      return [...prev, { slug, name, count: 0, thumbnails: [] }];
    });

  switch (route.name) {
    case 'home':
      return <Home key={key} />;
    case 'explore':
      return <Explore key={key} sense={route.sense} point={route.point} />;
    case 'dex':
      return <Dex key={key} />;
    case 'dexDetail':
      return <DexDetail key={key} sensation={route.sensation} />;
    case 'archive':
      return <Archive key={key} folders={folders} onCreateFolder={createFolder} />;
    case 'folder':
      return <FolderDetail key={key} folder={folders.find((f) => f.slug === route.slug)} />;
    case 'components':
      return <ComponentPreview />;
    default:
      return <NotFound key={key} />;
  }
}
