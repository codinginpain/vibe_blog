'use client';

import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { useRouter } from 'next/navigation';

export default function InsertForm() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [slug, setSlug] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage('');

    try {
      // slug가 비어있으면 title에서 자동 생성
      const finalSlug = slug || title.toLowerCase().replace(/\s+/g, '-').replace(/[^\w\-]+/g, '');

      const { data, error } = await supabase
        .from('posts')
        .insert([
          {
            title: title,
            content: content,
            slug: finalSlug,
            created_at: new Date().toISOString()
          }
        ])
        .select();

      if (error) {
        throw error;
      }

      setMessage('글이 성공적으로 추가되었습니다!');
      setTitle('');
      setContent('');
      setSlug('');
      
      // 2초 후 글 목록 페이지로 이동
      setTimeout(() => {
        router.push('/');
      }, 2000);

    } catch (error) {
      console.error('Error inserting post:', error);
      setMessage(`에러가 발생했습니다: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <form onSubmit={handleSubmit} style={{ 
        padding: '2rem', 
        border: '1px solid var(--border-light)', 
        borderRadius: '8px',
        backgroundColor: 'var(--card)'
      }}>
        <div style={{ marginBottom: '1.5rem' }}>
          <label htmlFor="title" style={{ 
            display: 'block', 
            marginBottom: '0.5rem',
            fontWeight: 'bold',
            fontSize: '1.1rem',
            color: 'var(--text-primary)'
          }}>
            제목 *
          </label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            style={{ 
              width: '100%', 
              padding: '0.75rem', 
              border: '1px solid var(--border-medium)', 
              borderRadius: '4px',
              fontSize: '1rem',
              backgroundColor: 'var(--background)',
              color: 'var(--text-primary)'
            }}
            placeholder="글 제목을 입력하세요"
          />
        </div>

        <div style={{ marginBottom: '1.5rem' }}>
          <label htmlFor="content" style={{ 
            display: 'block', 
            marginBottom: '0.5rem',
            fontWeight: 'bold',
            fontSize: '1.1rem',
            color: 'var(--text-primary)'
          }}>
            내용 *
          </label>
          <textarea
            id="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
            rows="8"
            style={{ 
              width: '100%', 
              padding: '0.75rem', 
              border: '1px solid var(--border-medium)', 
              borderRadius: '4px',
              fontSize: '1rem',
              resize: 'vertical',
              backgroundColor: 'var(--background)',
              color: 'var(--text-primary)'
            }}
            placeholder="글 내용을 입력하세요"
          />
        </div>

        <div style={{ marginBottom: '2rem' }}>
          <label htmlFor="slug" style={{ 
            display: 'block', 
            marginBottom: '0.5rem',
            fontWeight: 'bold',
            fontSize: '1.1rem',
            color: 'var(--text-primary)'
          }}>
            슬러그 (선택사항)
          </label>
          <input
            type="text"
            id="slug"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            style={{ 
              width: '100%', 
              padding: '0.75rem', 
              border: '1px solid var(--border-medium)', 
              borderRadius: '4px',
              fontSize: '1rem',
              backgroundColor: 'var(--background)',
              color: 'var(--text-primary)'
            }}
            placeholder="예: my-first-post (비워두면 제목에서 자동 생성)"
          />
          <small style={{ color: 'var(--text-muted)', marginTop: '0.25rem', display: 'block' }}>
            슬러그는 URL에 사용되며, 영문과 하이픈만 사용하는 것을 권장합니다.
          </small>
        </div>

        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <button
            type="submit"
            disabled={isLoading}
            style={{
              padding: '0.75rem 2rem',
              backgroundColor: 'var(--button-primary)',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: isLoading ? 'not-allowed' : 'pointer',
              fontSize: '1rem',
              fontWeight: 'bold'
            }}
          >
            {isLoading ? '추가 중...' : '글 작성하기'}
          </button>
          
          <button
            type="button"
            onClick={() => router.push('/')}
            style={{
              padding: '0.75rem 2rem',
              backgroundColor: 'var(--button-secondary)',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '1rem'
            }}
          >
            취소
          </button>
        </div>
      </form>

      {message && (
        <div style={{ 
          marginTop: '1rem', 
          padding: '1rem', 
          backgroundColor: message.includes('성공') ? 'var(--status-success)' : 'var(--status-error)',
          color: message.includes('성공') ? '#155724' : '#721c24',
          borderRadius: '4px',
          border: `1px solid ${message.includes('성공') ? '#c3e6cb' : '#f5c6cb'}`,
          textAlign: 'center'
        }}>
          {message}
          {message.includes('성공') && (
            <p style={{ margin: '0.5rem 0 0 0', fontSize: '0.9rem' }}>
              2초 후 글 목록으로 이동합니다...
            </p>
          )}
        </div>
      )}
    </div>
  );
} 