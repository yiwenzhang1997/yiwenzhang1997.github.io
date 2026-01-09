import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import matter from 'gray-matter';
import readingTime from 'reading-time';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const postsDirectory = path.join(__dirname, '../content/posts');
const outputFile = path.join(__dirname, '../src/posts.json');

// Ensure src directory exists
const srcDir = path.join(__dirname, '../src');
if (!fs.existsSync(srcDir)) {
  fs.mkdirSync(srcDir, { recursive: true });
}

// Read all markdown files from content/posts
let files = [];
if (fs.existsSync(postsDirectory)) {
  files = fs.readdirSync(postsDirectory).filter(file => file.endsWith('.md') && file !== 'README.md');
} else {
  console.warn(`⚠️  Directory ${postsDirectory} does not exist. Creating it...`);
  fs.mkdirSync(postsDirectory, { recursive: true });
  files = [];
}

const posts = files.map(filename => {
  const filePath = path.join(postsDirectory, filename);
  const fileContents = fs.readFileSync(filePath, 'utf8');
  const { data: frontmatter, content } = matter(fileContents);
  
  // Generate ID from filename (remove .md extension)
  const id = filename.replace(/\.md$/, '');
  
  // Calculate reading time
  const stats = readingTime(content);
  
  // Parse date from frontmatter or file modification time
  let date = frontmatter.date;
  if (!date) {
    const fileStats = fs.statSync(filePath);
    date = new Date(fileStats.mtime).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }
  
  // Format date if it's a Date object or ISO string
  if (date instanceof Date) {
    date = date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  } else if (typeof date === 'string' && date.match(/^\d{4}-\d{2}-\d{2}/)) {
    // ISO date format
    const d = new Date(date);
    date = d.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }
  
  // Extract excerpt from frontmatter or first paragraph of content
  const excerpt = frontmatter.excerpt || content.split('\n\n')[0].substring(0, 200).trim();
  
  // Parse tags - can be string (comma-separated) or array
  let tags = frontmatter.tags || [];
  if (typeof tags === 'string') {
    tags = tags.split(',').map(t => t.trim()).filter(t => t);
  }
  
  return {
    id,
    title: frontmatter.title || 'Untitled',
    excerpt,
    content: content.trim(),
    date,
    readingTime: frontmatter.readingTime || stats.text,
    tags: tags,
    image: frontmatter.image || undefined
  };
});

// Sort posts by date (newest first)
posts.sort((a, b) => {
  const dateA = new Date(a.date);
  const dateB = new Date(b.date);
  return dateB - dateA;
});

// Write to JSON file (empty array if no posts)
fs.writeFileSync(outputFile, JSON.stringify(posts, null, 2), 'utf8');

if (posts.length === 0) {
  console.log(`ℹ️  No posts found in ${postsDirectory}. Generated empty posts.json`);
} else {
  console.log(`✅ Generated ${posts.length} posts to ${outputFile}`);
}
