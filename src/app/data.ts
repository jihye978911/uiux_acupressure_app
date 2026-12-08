import type { SensationName, VideoCardProps } from '../components';

/*
  화면 데이터 (02 결정 D6: 코드 안 고정 데이터).
  문구는 모두 Figma "최종 결과물" 페이지의 글자를 그대로 옮겼습니다.
*/

/* base가 './'라서, CSS 변수 url()로 넘겨도 깨지지 않게 페이지 기준 전체 주소로 만듦 (FolderCard와 같은 방식) */
const img = (path: string) => new URL(`${import.meta.env.BASE_URL}images/${path}`, document.baseURI).href;

export const IMAGES = {
  bgLight: img('bg/bg-light.png'),
  bgDark: img('bg/bg-dark.png'),
  body: img('explore/body.png'),
  acupoint: {
    족삼리: img('acupoints/jok-sam-ri.jpg'),
    내협: img('acupoints/nae-hyeop.jpg'),
    합곡: img('acupoints/hap-gok.jpg'),
  },
  hapgokGuide: img('acupoints/hap-gok-guide.png'),
  videos: [1, 2, 3, 4].map((n) => img(`videos/video-${n}.png`)),
};

/** 감각 도감 · 상세 (Figma 119:2204, 113:1201 외 5) */
export interface Sensation {
  name: SensationName;
  /** 도감 목록 카드 설명 */
  summary: string;
  /** 상세 화면 짧은 설명 (목록과 다른 감각이 있음) */
  short: string;
  /** 상세: 구체적인 설명 */
  detail: string;
  /** 상세: 관련될 수 있는 불편감 */
  related: string[];
  /** 상세: 이름 위 유형 (Figma에는 붓기에만 있음) */
  kind?: string;
}

export const SENSATIONS: Sensation[] = [
  {
    name: '답답함',
    summary: '신체 내부의 흐름이 정체되거나 갇힌 듯한 감각',
    short: '신체 내부의 흐름이 정체되거나 갇힌 듯한 감각',
    detail: '몸 안의 흐름이 막혀 한곳에 머무는 듯한 느낌입니다. 시원하게 풀리지 않고 안쪽에 무언가 쌓여 있는 것처럼 느껴집니다.',
    related: ['식사 후 속이 더부룩하고 막힌 느낌', '명치 부근이 꽉 찬 느낌', '몸이 무겁고 순환이 안 되는 듯한 느낌'],
  },
  {
    name: '욱신거림',
    summary: '특정 부위를 중심으로 파동이 반복적으로 퍼져 나가는 감각',
    short: '특정 부위를 중심으로 파동이 반복적으로 퍼져 나가는 감각',
    detail:
      '통증이 한 부위에 머물면서 맥박처럼 일정한 간격으로 커졌다 작아지기를 반복합니다. 중심에서 가장 강하게 느껴지고, 바깥으로 갈수록 감각이 약해집니다.',
    related: ['관자놀이 쪽이 욱신거리는 두통', '오래 쓴 근육이 쑤시는 느낌', '부딪힌 부위가 맥박처럼 아픈 느낌'],
  },
  {
    name: '찌릿함',
    summary: '날카로운 자극이 순간적으로 뻗어 나가는 감각',
    short: '특정 지점에서 날카로운 자극이 순간적으로 뻗어 나가는 감각',
    detail: '한 지점에서 시작된 날카로운 자극이 짧은 순간 다른 부위로 뻗어 나갑니다. 오래 머물기보다 갑자기 나타났다 사라집니다.',
    related: ['팔꿈치를 부딪혔을 때 손끝까지 뻗치는 느낌', '목을 돌릴 때 어깨 쪽으로 뻗는 자극', '손목을 오래 쓴 뒤 손가락 쪽으로 오는 자극'],
  },
  {
    name: '압박감',
    summary: '특정 부위가 무언가에 눌리거나 무게가 실리는 듯한 감각',
    short: '특정 부위가 무언가에 눌리거나 무게가 실리는 듯한 감각',
    detail: '특정 부위 위에 무언가가 얹혀 있거나 누르고 있는 듯한 무거움이 느껴집니다. 아래로 갈수록 누르는 힘이 커지는 느낌입니다.',
    related: ['어깨에 무게가 실린 듯 무거운 느낌', '머리를 조이는 듯한 느낌', '오래 앉은 뒤 허리가 눌리는 느낌'],
  },
  {
    name: '저림',
    summary: '미세한 자극이 퍼지거나 감각이 둔해지는 듯한 감각',
    short: '피부 표면을 따라 미세한 자극이 퍼지거나 감각이 둔해지는 듯한 감각',
    detail:
      '피부 표면을 따라 작은 자극이 흩어지듯 퍼지거나, 감각이 무뎌진 듯 둔하게 느껴집니다. 자극이 일정하지 않고 여기저기서 느껴집니다.',
    related: ['오래 앉은 뒤 다리가 저린 느낌', '손가락 끝이 둔해지는 느낌', '팔을 베고 잔 뒤 팔이 저린 느낌'],
  },
  {
    name: '붓기',
    kind: '막히는 감각',
    summary: '신체 표면이 안쪽에서부터 부풀어 오르는 듯한 감각',
    short: '신체 표면이 안쪽에서부터 부풀어 오르는 듯한 감각',
    detail:
      '피부 아래가 차오르듯 부풀어 오르며 표면이 팽팽해지는 느낌입니다. 누르면 묵직하게 느껴지고, 시간이 지나며 서서히 커지거나 가라앉습니다.',
    related: ['오래 서 있은 뒤 발목이 붓는 느낌', '아침에 얼굴이나 손이 부은 느낌', '짠 음식을 먹은 뒤 몸이 붓는 느낌'],
  },
];

export const findSensation = (name: string) => SENSATIONS.find((s) => s.name === name);

/** 감각 탐색 태그 — Figma 그대로 5개 (02 결정 C2: 압박감 없음) */
export const EXPLORE_SENSES: SensationName[] = ['답답함', '욱신거림', '찌릿함', '저림', '붓기'];

/** 오늘의 감각 (홈 큰 글자·그림, 감각 탐색 기본값). Figma Sensation Visual Size=Home은 답답함만 있음 */
export const TODAY_SENSATION = '답답함' as const;

/** 홈 카드 3장 (Figma 145:823, 145:830, 145:837) */
export const HOME_CARDS: { part: string; sensation: SensationName; description: string }[] = [
  { part: '머리', sensation: '답답함', description: '화면을 너무 오래 보셨나요? 잠시 눈을 쉬게 하고 시원한 바람을 쐬어보세요.' },
  { part: '손', sensation: '찌릿함', description: '손을 오래 사용하셨나요? 손가락을 천천히 펴고 오므려 보세요.' },
  { part: '배', sensation: '욱신거림', description: '식사를 급하게 하셨나요? 편안한 자세로 쉬어가세요.' },
];

/** 혈자리 (Figma 145:908, 145:915, 145:922). 펼친 내용은 Figma에 합곡만 있음 (02 결정 D4) */
export interface Acupoint {
  name: '족삼리' | '내협' | '합곡';
  /** 접힘 사진. Figma에서 합곡 접힘은 족삼리 사진을 씀 */
  collapsedPhoto: string;
  expanded?: {
    photo: string;
    illustration: string;
    illustrationAlt: string;
    steps: string[];
    videos: VideoCardProps[];
  };
}

/** 영상 주소: 실제 주소를 아직 받지 못해 Figma 연결 주소(유튜브 첫 페이지)를 그대로 씀 — 01 요청 Q9 */
export const VIDEO_URL = 'https://www.youtube.com';

export const ACUPOINTS: Acupoint[] = [
  { name: '족삼리', collapsedPhoto: IMAGES.acupoint.족삼리 },
  { name: '내협', collapsedPhoto: IMAGES.acupoint.내협 },
  {
    name: '합곡',
    collapsedPhoto: IMAGES.acupoint.족삼리,
    expanded: {
      photo: IMAGES.acupoint.합곡,
      illustration: IMAGES.hapgokGuide,
      illustrationAlt: '손등의 엄지와 검지 사이 합곡혈 위치와, 반대쪽 엄지로 누르는 모습',
      steps: [
        '손등을 위로 향하게 한 뒤, 엄지와 검지 사이에서 접었을 때 튀어나옵니다. 도톰한 살집을 눌렀을 때 오목한 곳이 합곡혈이에요.',
        '반대쪽 엄지손가락을 합곡혈에 올리고, 검지 쪽을 향해 지그시 눌러주세요.',
        '약 5초간 눌렀다가 3초 정도 힘을 빼주세요. 이때 손가락을 완전히 떼기보다는 압력을 풀어주는 느낌으로 진행해 주세요.',
        '누르고 힘을 빼는 동작을 5~10회 정도 반복해 주세요.',
      ],
      videos: IMAGES.videos.map((src, i) => ({
        title: `합곡 지압 추천 영상 ${i + 1}`,
        imageSrc: src,
        href: VIDEO_URL,
        target: '_blank',
        rel: 'noreferrer',
      })),
    },
  },
];

/** 보관함 › 이번 주 감각 (02 결정 C1: 보관함 화면 기준) */
export const WEEKLY: { sensation: SensationName; count: string }[] = [
  { sensation: '답답함', count: '이번 주 7번' },
  { sensation: '붓기', count: '이번 주 4번' },
  { sensation: '압박감', count: '이번 주 2번' },
];

/** 폴더 안 콘텐츠 (Figma 113:2729). '소화 불편'만 Figma에 내용이 있음 (02 결정 C3) */
export type FolderContent =
  | { id: string; type: '지압 방법'; title: string; description: string; thumbnailSrc: string; point: Acupoint['name']; sense: SensationName }
  | { id: string; type: '영상'; title: string; thumbnailSrc: string; href: string };

export interface Folder {
  slug: string;
  name: string;
  /** Figma 폴더 카드의 개수 글자 */
  count: number;
  thumbnails: string[];
  contents?: FolderContent[];
}

export const INITIAL_FOLDERS: Folder[] = [
  {
    slug: '소화-불편',
    name: '소화 불편',
    count: 3,
    thumbnails: [IMAGES.acupoint.족삼리, IMAGES.videos[0]],
    contents: [
      {
        id: 'c1',
        type: '지압 방법',
        title: '족삼리',
        description: '무릎 아래 오목한 곳을 천천히 눌러 주세요.',
        thumbnailSrc: IMAGES.acupoint.족삼리,
        point: '족삼리',
        sense: '답답함',
      },
      { id: 'c2', type: '영상', title: '소화를 돕는 족삼리 지압법 01', thumbnailSrc: IMAGES.videos[1], href: VIDEO_URL },
      { id: 'c3', type: '영상', title: '소화를 돕는 합곡 지압법 02', thumbnailSrc: IMAGES.videos[0], href: VIDEO_URL },
    ],
  },
  { slug: '두통', name: '두통', count: 4, thumbnails: [IMAGES.acupoint.합곡, IMAGES.videos[1]] },
  { slug: '눈-피로', name: '눈 피로', count: 1, thumbnails: [IMAGES.videos[2]] },
  { slug: '자주-찾는-정보', name: '자주 찾는 정보', count: 1, thumbnails: [IMAGES.videos[3]] },
];

export const slugify = (name: string) => name.trim().replace(/\s+/g, '-');
