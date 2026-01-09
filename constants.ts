
import { Post, SiteConfig } from './types';

export const CONFIG: SiteConfig = {
  name: "Yiwen Zhang",
  role: "Quantitative UX Researcher",
  bio: "Learner and dog person",
  location: "Bay Area, CA",
  email: "zhangyiwen0623@gmail.com",
  website: "yiwenzhang1997.github.io",
  github: "https://github.com/yiwenzhang1997",
  linkedin: "https://www.linkedin.com/in/yiwen-zhang-868368190/"
};

// Posts are automatically generated from markdown files in content/posts/
// Run `npm run generate-posts` to regenerate posts.json
import postsData from './src/posts.json';

export const MOCK_POSTS: Post[] = postsData as Post[];
