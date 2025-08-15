// src/app/posts/[slug]/page.js

import { supabase } from '../../../lib/supabase';
import Link from 'next/link';

export default async function PostPage({ params }) {
  // URL 디코딩
  const decodedSlug = decodeURIComponent(params.slug);
  
  const { data: posts, error } = await supabase
    .from('posts')
    .select('*')
    .eq('slug', decodedSlug);

  if (error) {
    return (
      <main style={{ backgroundColor: 'var(--background)', minHeight: '100vh', padding: '1rem' }}>
        <div style={{ 
          maxWidth: '800px', 
          margin: '0 auto', 
          padding: '2rem',
          textAlign: 'center'
        }}>
          <h1 style={{ color: 'var(--text-primary)', marginBottom: '1rem' }}>오류가 발생했습니다</h1>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
            글을 불러오는 중 문제가 발생했습니다.
          </p>
          <Link 
            href="/"
            style={{
              padding: '0.75rem 1.5rem',
              backgroundColor: 'var(--button-primary)',
              color: 'white',
              textDecoration: 'none',
              borderRadius: '4px'
            }}
          >
            메인으로 돌아가기
          </Link>
        </div>
      </main>
    );
  }

  if (!posts || posts.length === 0) {
    return (
      <main style={{ backgroundColor: 'var(--background)', minHeight: '100vh', padding: '1rem' }}>
        <div style={{ 
          maxWidth: '800px', 
          margin: '0 auto', 
          padding: '2rem',
          textAlign: 'center'
        }}>
          <h1 style={{ color: 'var(--text-primary)', marginBottom: '1rem' }}>글을 찾을 수 없습니다</h1>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
            요청하신 글을 찾을 수 없습니다. URL을 확인해주세요.
          </p>
          <Link 
            href="/"
            style={{
              padding: '0.75rem 1.5rem',
              backgroundColor: 'var(--button-primary)',
              color: 'white',
              textDecoration: 'none',
              borderRadius: '4px'
            }}
          >
            메인으로 돌아가기
          </Link>
        </div>
      </main>
    );
  }

  const post = posts[0]; // 첫 번째 결과 사용

  return (
    <main style={{ backgroundColor: 'var(--background)', minHeight: '100vh', padding: '1rem' }}>
      {/* 네비게이션 */}
      <nav style={{ 
        marginBottom: '2rem', 
        padding: '1rem', 
        backgroundColor: 'var(--surface)', 
        borderRadius: '8px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        border: '1px solid var(--border-light)',
        maxWidth: '800px',
        margin: '0 auto 2rem auto'
      }}>
        <Link 
          href="/" 
          style={{
            padding: '0.5rem 1rem',
            backgroundColor: 'var(--button-secondary)',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '4px'
          }}
        >
          ← 글 목록으로
        </Link>
        <Link 
          href="/write" 
          style={{
            padding: '0.5rem 1rem',
            backgroundColor: 'var(--button-primary)',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '4px',
            fontWeight: 'bold'
          }}
        >
          새 글 작성
        </Link>
      </nav>

      <article style={{ maxWidth: '800px', margin: '0 auto' }}>
        <header style={{ marginBottom: '2rem' }}>
          <h1 style={{ 
            margin: '0 0 1rem 0', 
            fontSize: '2.5rem',
            lineHeight: '1.2',
            color: 'var(--text-primary)'
          }}>
            {post.title}
          </h1>
          <div style={{ 
            display: 'flex', 
            gap: '1rem', 
            color: 'var(--text-secondary)',
            fontSize: '0.9rem',
            borderTop: '1px solid var(--border-light)',
            paddingTop: '1rem'
          }}>
            <span>작성일: {new Date(post.created_at).toLocaleDateString('ko-KR')}</span>
          </div>
        </header>
        
        <div style={{ 
          lineHeight: '1.8',
          fontSize: '1.1rem',
          color: 'var(--text-primary)'
        }}>
          {post.content}
        </div>
      </article>
    </main>
  );
}

// **선택 사항:** 정적 경로 생성 (Static Params)
export async function generateStaticParams() {
  const { data: posts } = await supabase.from('posts').select('slug');
  return posts?.map(({ slug }) => ({ slug })) || [];
}