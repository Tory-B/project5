const buildAvatar = ({ bg1, bg2, accent, initials }) => {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 480" role="img" aria-label="${initials}">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${bg1}" />
          <stop offset="100%" stop-color="${bg2}" />
        </linearGradient>
      </defs>
      <rect width="480" height="480" rx="36" fill="url(#bg)" />
      <circle cx="240" cy="178" r="88" fill="#ffffff" fill-opacity="0.52" />
      <circle cx="240" cy="170" r="66" fill="#ffffff" />
      <circle cx="214" cy="156" r="9" fill="#334155" />
      <circle cx="266" cy="156" r="9" fill="#334155" />
      <path d="M218 190 C230 204 250 204 262 190" fill="none" stroke="#334155" stroke-width="8" stroke-linecap="round"/>
      <path d="M130 372 C130 300 182 255 240 255 C298 255 350 300 350 372 V410 H130 Z" fill="#ffffff" fill-opacity="0.72" />
      <circle cx="240" cy="154" r="134" fill="none" stroke="${accent}" stroke-width="12" opacity="0.22" />
      <text x="50%" y="430" text-anchor="middle" font-size="46" font-family="Arial, sans-serif" font-weight="700" fill="#1f2937">${initials}</text>
    </svg>
  `;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
};

export const lions = [
  {
    id: "lion-1",
    name: "김냥냥",
    part: "Frontend",
    club: "LION TRACK",
    summary: "구조적인 UI를 고민하는 프론트엔드 개발자입니다.",
    intro:
      "사용자 경험을 중요하게 생각하며 깔끔한 인터페이스를 만드는 것을 좋아합니다. HTML, CSS로 레이아웃을 구현하는 과정에 재미를 느끼고 있습니다.",
    skills: ["HTML/CSS", "JavaScript", "React"],
    email: "tory@email.com",
    phone: "010-1234-5678",
    website: "https://github.com/tory",
    message: "버그는 언젠가 잡힌다... 아마도.",
    image: buildAvatar({
      bg1: "#f6d7b4",
      bg2: "#fff5ea",
      accent: "#ff7a18",
      initials: "KN",
    }),
    isMine: true,
  },
  {
    id: "lion-2",
    name: "박민준",
    part: "Backend",
    club: "LION TRACK",
    summary: "안정적인 서버 구조에 관심이 많습니다.",
    intro:
      "데이터 처리와 서버 로직 설계에 흥미가 있습니다. Java와 데이터베이스를 공부하며 백엔드 개발 역량을 키우고 있습니다.",
    skills: ["Java", "Spring", "MySQL"],
    email: "minjun@email.com",
    phone: "010-2345-6789",
    website: "https://github.com/minjun",
    message: "에러 로그는 나의 일기장.",
    image: buildAvatar({
      bg1: "#dce6f8",
      bg2: "#eff5ff",
      accent: "#3357ff",
      initials: "PM",
    }),
  },
  {
    id: "lion-3",
    name: "이지윤",
    part: "Design",
    club: "LION TRACK",
    summary: "사용자 중심 디자인을 고민합니다.",
    intro:
      "깔끔하고 직관적인 UI를 설계하는 것을 좋아합니다. Figma를 활용한 프로토타입 제작에 관심이 많습니다.",
    skills: ["Figma", "UI/UX", "Photoshop"],
    email: "jiyoon@email.com",
    phone: "010-3456-7890",
    website: "https://github.com/jiyoon",
    message: "예쁜 디자인보다 편한 디자인.",
    image: buildAvatar({
      bg1: "#f6d7ea",
      bg2: "#fff0f7",
      accent: "#c2418e",
      initials: "JY",
    }),
  },
  {
    id: "lion-4",
    name: "최서준",
    part: "Frontend",
    club: "LION TRACK",
    summary: "인터랙션 있는 웹을 만드는 게 재밌습니다.",
    intro:
      "JavaScript를 활용한 동적인 웹 페이지 구현에 흥미가 있습니다. React도 천천히 공부 중입니다.",
    skills: ["JavaScript", "React", "CSS"],
    email: "seojun@email.com",
    phone: "010-4567-8901",
    website: "https://github.com/seojun",
    message: "console.log는 최고의 친구.",
    image: buildAvatar({
      bg1: "#dff5d9",
      bg2: "#f4fff1",
      accent: "#16a34a",
      initials: "SJ",
    }),
  },
  {
    id: "lion-5",
    name: "정하늘",
    part: "Backend",
    club: "LION TRACK",
    summary: "데이터 흐름을 이해하는 개발자가 되고 싶습니다.",
    intro:
      "API 설계와 데이터베이스 최적화에 관심이 많습니다. 문제 해결 과정을 즐깁니다.",
    skills: ["Node.js", "MongoDB", "Express"],
    email: "haneul@email.com",
    phone: "010-5678-9012",
    website: "https://github.com/haneul",
    message: "백엔드는 조용히 강하다.",
    image: buildAvatar({
      bg1: "#e9e3ff",
      bg2: "#f5f1ff",
      accent: "#7c3aed",
      initials: "HN",
    }),
  },
  {
    id: "lion-6",
    name: "한예린",
    part: "Design",
    club: "LION TRACK",
    summary: "브랜드 감성을 담은 UI를 만들고 싶습니다.",
    intro:
      "색감과 사용자 흐름을 함께 고려하는 디자이너를 목표로 하고 있습니다.",
    skills: ["Figma", "Illustrator", "UX Research"],
    email: "yerin@email.com",
    phone: "010-6789-0123",
    website: "https://github.com/yerin",
    message: "디자인도 결국 소통이다.",
    image: buildAvatar({
      bg1: "#d9f0f1",
      bg2: "#eefcff",
      accent: "#0f766e",
      initials: "YR",
    }),
  },
  {
    id: "lion-7",
    name: "오지훈",
    part: "Backend",
    club: "LION TRACK",
    summary: "효율적인 코드 작성이 목표입니다.",
    intro:
      "알고리즘 문제를 푸는 걸 좋아하고 서버 성능 개선에도 관심이 있습니다.",
    skills: ["Python", "Django", "PostgreSQL"],
    email: "jihoon@email.com",
    phone: "010-7890-1234",
    website: "https://github.com/jihoon",
    message: "오늘의 리팩토링은 내일의 행복.",
    image: buildAvatar({
      bg1: "#fff0cc",
      bg2: "#fff9e9",
      accent: "#f59e0b",
      initials: "JH",
    }),
  },
  {
    id: "lion-8",
    name: "윤수빈",
    part: "Frontend",
    club: "LION TRACK",
    summary: "반응형 웹 구현을 좋아합니다.",
    intro:
      "다양한 화면 크기에서도 자연스럽게 보이는 UI를 만드는 데 관심이 있습니다.",
    skills: ["CSS Grid", "Flexbox", "JavaScript"],
    email: "subin@email.com",
    phone: "010-8901-2345",
    website: "https://github.com/subin",
    message: "픽셀 하나까지 집착합니다.",
    image: buildAvatar({
      bg1: "#f7dbe9",
      bg2: "#fff4fa",
      accent: "#ec4899",
      initials: "YS",
    }),
  },
  {
    id: "lion-9",
    name: "강도윤",
    part: "Design",
    club: "LION TRACK",
    summary: "디자인과 개발의 연결고리가 되고 싶습니다.",
    intro:
      "디자인뿐 아니라 실제 구현 과정도 이해하는 디자이너가 되고 싶습니다.",
    skills: ["Figma", "HTML/CSS", "Prototype"],
    email: "doyoon@email.com",
    phone: "010-9012-3456",
    website: "https://github.com/doyoon",
    message: "보이는 것도 중요하고, 쓰이는 건 더 중요하다.",
    image: buildAvatar({
      bg1: "#e5e7eb",
      bg2: "#f8fafc",
      accent: "#475569",
      initials: "DY",
    }),
  },
];