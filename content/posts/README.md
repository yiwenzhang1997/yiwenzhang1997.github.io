# Blog Posts Directory

Add your blog posts here as Markdown files (`.md`).

## Quick Start

1. Click **"Add file"** → **"Create new file"** above
2. Name your file: `my-post-title.md`
3. Copy this template:

```markdown
---
title: "Your Post Title"
excerpt: "A brief summary that appears on the blog list page"
date: "Jan 15, 2025"
tags: ["Tag1", "Tag2"]
---

Your post content goes here. Use **Markdown** for formatting!

## Headers Work

- Lists work
- **Bold** and *italic* text
- Code blocks with syntax highlighting
```

4. Click **"Commit"** - your post will appear automatically!

## Frontmatter Fields

- `title` (required) - Post title
- `excerpt` (required) - Short summary for the blog list
- `date` (required) - Publication date (format: "MMM DD, YYYY")
- `tags` (optional) - Array of tags: `["Tag1", "Tag2"]` or comma-separated string
- `readingTime` (optional) - Auto-calculated if omitted
- `image` (optional) - Path to featured image

## Tips

- The filename (without `.md`) becomes the post URL slug
- Use descriptive filenames: `my-awesome-post.md` → URL: `/blog/my-awesome-post`
- Posts are automatically sorted by date (newest first)
- Reading time is calculated automatically based on word count
