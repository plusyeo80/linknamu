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

// TODO: 보여 주기용 더미 값. 실제 이름, 소개, 사진, 링크로 교체
export const profile: Profile = {
  name: "여신영",
  bio: "세계 최고 미남",
  image: "/profile-placeholder.svg",
  links: [
    { id: "github", title: "GitHub", url: "https://example.com/github" },
    { id: "linkedin", title: "LinkedIn", url: "https://example.com/linkedin" },
    { id: "blog", title: "Blog", url: "https://example.com/blog" },
  ],
};
