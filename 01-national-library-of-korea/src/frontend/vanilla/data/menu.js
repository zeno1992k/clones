// 공통 메뉴 데이터
export const menuData = [
  // [1] 자료검색
  {
    id: "search",
    title: "자료검색",
    children: [
      { title: "소장자료", href: "#" },

      {
        title: "Web DB",
        children: [
          { title: "통합검색", href: "#" },
          { title: "국외DB", href: "#" },
          { title: "국내DB", href: "#" }
        ]
      },

      { title: "지식정보 통합검색", href: "#" },
      { title: "오아시스(OASIS)", href: "#" },
      { title: "OAK국가리포지터리", href: "#" },
      { title: "국가서지 LOD", href: "#" },
      { title: "국가자료종합목록", href: "#" },
      { title: "국가전자도서관", href: "#" },
      { title: "한국고문헌종합목록", href: "#" },

      {
        title: "근대문학종합목록",
        children: [
          { title: "서비스 소개", href: "#" },
          { title: "작가/작품정보", href: "#" },
          { title: "자료검색", href: "#" }
        ]
      },

      { title: "본문검색 서비스", href: "#" },
      { title: "디지털화 자료", href: "#" },
      { title: "AI 학습데이터(공유서재)", href: "#" }
    ]
  },

  // [2] 컬렉션
  {
    id: "collection",
    title: "컬렉션",
    children: [{ title: "신착도서", href: "#" }]
  },

  // [3] 도서관 서비스
  {
    id: "service",
    title: "도서관 서비스",
    children: [{ title: "사서에게 물어보세요", href: "#" }]
  },

  // [4] 교육·문화행사
  {
    id: "culture",
    title: "교육·문화행사",
    children: [{ title: "교육프로그램", href: "#" }]
  },

  // [5] 도서관 이용
  {
    id: "visit",
    title: "도서관 이용",
    children: [{ title: "이용시간", href: "#" }]
  },

  // [6] 도서관 소개
  {
    id: "about",
    title: "도서관 소개",
    children: [{ title: "인사말", href: "#" }]
  }
];