export type LinkItem = {
  id: string;
  title: string;
  url: string;
};

export type Profile = {
  name: string;
  bio: string;
  /** public/ 기준 경로 (예: "/profile.jpg"). 없으면 이름 첫 글자를 표시한다. */
  image?: string;
  links: LinkItem[];
};

// TODO: 보여 주기용 더미 값. 실제 링크로 교체
export const profile: Profile = {
  name: "야리꾸리",
  bio: "티엠씨 전산담당 | 요즘 클로드코드 공부중!!",
  image: "/가족사진.jpg",
  links: [
    { id: "github", title: "** GitHub", url: "https://github.com/plusyeo80" },
    { id: "linkedin", title: "&& Linkedin", url: "http://besttmc.com" },
    { id: "blog", title: "Blog", url: "https://example.com/blog" },
  ],
};
