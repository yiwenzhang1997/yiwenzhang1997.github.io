
export interface Post {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  readingTime: string;
  image?: string;
  tags?: string[];
}

export interface SiteConfig {
  name: string;
  role: string;
  bio: string;
  location: string;
  email: string;
  website: string;
  github?: string;
  linkedin?: string;
}
