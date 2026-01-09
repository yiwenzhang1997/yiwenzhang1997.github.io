
import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, Calendar, Tag } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { MOCK_POSTS, CONFIG } from '../constants';

const PostDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const post = MOCK_POSTS.find(p => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!post) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold mb-4">Post not found</h2>
        <button 
          onClick={() => navigate('/blog')}
          className="text-gray-500 hover:text-black transition-colors"
        >
          Back to blog
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700">
      <Link 
        to="/blog" 
        className="inline-flex items-center text-xs uppercase tracking-widest font-bold text-gray-400 hover:text-black transition-colors mb-12"
      >
        <ArrowLeft size={12} className="mr-2" />
        Back to blog
      </Link>

      <article>
        <header className="mb-12">
          <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-6 leading-tight">
            {post.title}
          </h1>
          
          <div className="flex flex-wrap items-center gap-6 text-xs text-gray-400 uppercase tracking-widest font-bold">
            <div className="flex items-center">
              <Calendar size={12} className="mr-2" />
              {post.date}
            </div>
            <div className="flex items-center">
              <Clock size={12} className="mr-2" />
              {post.readingTime}
            </div>
            {post.tags?.map(tag => (
              <div key={tag} className="flex items-center text-black">
                <Tag size={12} className="mr-2" />
                {tag}
              </div>
            ))}
          </div>
        </header>

        <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
          <ReactMarkdown
            components={{
              h1: ({node, ...props}) => <h1 className="text-3xl font-bold mt-8 mb-4" {...props} />,
              h2: ({node, ...props}) => <h2 className="text-2xl font-bold mt-6 mb-3" {...props} />,
              h3: ({node, ...props}) => <h3 className="text-xl font-bold mt-4 mb-2" {...props} />,
              p: ({node, ...props}) => <p className="mb-4 leading-relaxed" {...props} />,
              ul: ({node, ...props}) => <ul className="list-disc list-inside mb-4 space-y-2" {...props} />,
              ol: ({node, ...props}) => <ol className="list-decimal list-inside mb-4 space-y-2" {...props} />,
              li: ({node, ...props}) => <li className="ml-4" {...props} />,
              strong: ({node, ...props}) => <strong className="font-bold" {...props} />,
              em: ({node, ...props}) => <em className="italic" {...props} />,
              code: ({node, inline, ...props}: any) => 
                inline ? (
                  <code className="bg-gray-100 px-1.5 py-0.5 rounded text-sm font-mono" {...props} />
                ) : (
                  <code className="block bg-gray-100 p-4 rounded mb-4 overflow-x-auto text-sm font-mono" {...props} />
                ),
              blockquote: ({node, ...props}) => (
                <blockquote className="border-l-4 border-gray-300 pl-4 italic my-4 text-gray-600" {...props} />
              ),
              a: ({node, ...props}) => <a className="text-black underline hover:text-gray-600" {...props} />,
            }}
          >
            {post.content}
          </ReactMarkdown>
        </div>
      </article>

      <div className="mt-20 pt-10 border-t border-gray-100 flex justify-between items-center">
        <div className="flex items-center space-x-4">
          <img className="w-10 h-10 rounded-full border-2 border-white object-cover shadow-sm grayscale" src="/images/me.jpg" alt={CONFIG.name} />
          <div>
            <p className="text-sm font-bold">{CONFIG.name}</p>
            <p className="text-xs text-gray-400">{CONFIG.role}</p>
          </div>
        </div>
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="text-xs uppercase tracking-widest font-bold text-gray-400 hover:text-black transition-colors"
        >
          Back to Top
        </button>
      </div>
    </div>
  );
};

export default PostDetail;
