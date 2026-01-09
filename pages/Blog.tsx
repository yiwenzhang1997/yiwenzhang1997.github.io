
import React from 'react';
import { Link } from 'react-router-dom';
import { MOCK_POSTS } from '../constants';
import { Post } from '../types';

// Added React.FC type to handle reserved props like 'key' correctly in TypeScript
const PostCard: React.FC<{ post: Post }> = ({ post }) => (
  <article className="group py-10 first:pt-0 last:pb-0 border-b border-gray-100 last:border-none animate-in fade-in slide-in-from-bottom-2 duration-500">
    <header className="mb-2 flex justify-between items-baseline gap-4">
      <h2 className="text-xl font-bold group-hover:text-gray-500 transition-colors">
        <Link to={`/blog/${post.id}`}>{post.title}</Link>
      </h2>
      <span className="text-xs text-gray-400 tabular-nums whitespace-nowrap">{post.date}</span>
    </header>
    <p className="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-2">
      {post.excerpt}
    </p>
    <footer className="flex items-center space-x-4 text-[10px] uppercase tracking-widest font-bold text-gray-300">
      <span>{post.readingTime}</span>
      {post.tags && post.tags.map(tag => (
        <span key={tag} className="before:content-['#'] hover:text-gray-500 cursor-pointer">{tag}</span>
      ))}
    </footer>
  </article>
);

const Blog: React.FC = () => {
  const hasPosts = MOCK_POSTS && MOCK_POSTS.length > 0;

  return (
    <div className="max-w-2xl mx-auto">
      <header className="mb-16">
        <h1 className="text-4xl font-black tracking-tight mb-4">Writing</h1>
        <p className="text-gray-500">Thoughts on late 20 life, career, and UX research.</p>
      </header>
      
      <div className="divide-y divide-gray-100">
        {hasPosts ? (
          MOCK_POSTS.map(post => (
            <PostCard key={post.id} post={post} />
          ))
        ) : (
          <div className="py-20 text-center animate-in fade-in duration-700">
            <p className="text-gray-400 text-lg italic">
              No posts yet. This page is still a work in progress.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Blog;
