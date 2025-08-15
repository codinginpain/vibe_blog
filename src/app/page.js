// src/app/page.js

import { supabase } from '../lib/supabase';
import Link from 'next/link';
import ThemeToggle from '../components/ThemeToggle';

export const revalidate = 0 // 데이터가 항상 최신 상태인지 확인하기 위해 revalidate를 0으로 설정

export default async function HomePage() {
  const { data: posts, error } = await supabase.from('posts').select('*');

  return (
    <main>
      {/* 네비게이션 */}
      <nav style={{ 
        marginBottom: '2rem', 
        padding: '1rem', 
        backgroundColor: 'var(--surface)',
        borderRadius: '8px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        border: '1px solid var(--border-light)'
      }}>
        <h1 style={{ margin: 0, color: 'var(--text-primary)' }}>블로그</h1>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <ThemeToggle />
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
        </div>
      </nav>
      
      <h2 style={{ color: 'var(--text-primary)' }}>최신 글 목록</h2>
      
      {/* 에러 처리 */}
      {error && (
        <div style={{ 
          marginBottom: '1rem', 
          padding: '1rem', 
          backgroundColor: 'var(--status-error)',
          color: '#721c24',
          borderRadius: '4px',
          border: '1px solid #f5c6cb'
        }}>
          <strong>연결 오류</strong><br/>
          블로그 글을 불러오는 중 문제가 발생했습니다. 잠시 후 다시 시도해주세요.
        </div>
      )}
      
      {posts && posts.length > 0 ? (
        <div style={{ display: 'grid', gap: '1rem' }}>
          {posts.map(post => (
            <article key={post.slug} style={{ 
              padding: '1rem', 
              border: '1px solid var(--border-light)', 
              borderRadius: '8px',
              backgroundColor: 'var(--card)'
            }}>
              <h3 style={{ margin: '0 0 0.5rem 0' }}>
                <Link 
                  href={`/posts/${post.slug}`}
                  style={{ 
                    color: 'var(--text-link)', 
                    textDecoration: 'none',
                    fontWeight: 'bold'
                  }}
                >
                  {post.title}
                </Link>
              </h3>
              <p style={{ 
                margin: '0 0 0.5rem 0', 
                color: 'var(--text-secondary)',
                fontSize: '0.9rem'
              }}>
                작성일: {new Date(post.created_at).toLocaleDateString('ko-KR')}
              </p>
              <p style={{ 
                margin: 0, 
                color: 'var(--text-primary)',
                lineHeight: '1.5'
              }}>
                {post.content.length > 150 
                  ? `${post.content.substring(0, 150)}...` 
                  : post.content
                }
              </p>
            </article>
          ))}
        </div>
      ) : !error ? (
        <div style={{ 
          padding: '2rem', 
          textAlign: 'center', 
          color: 'var(--text-secondary)',
          backgroundColor: 'var(--surface)',
          borderRadius: '8px',
          border: '1px solid var(--border-light)'
        }}>
          <p>아직 작성된 글이 없습니다.</p>
          <Link 
            href="/write"
            style={{
              display: 'inline-block',
              padding: '0.5rem 1rem',
              backgroundColor: 'var(--button-primary)',
              color: 'white',
              textDecoration: 'none',
              borderRadius: '4px',
              marginTop: '1rem'
            }}
          >
            첫 번째 글 작성하기
          </Link>
        </div>
      ) : null}
    </main>
  );
}