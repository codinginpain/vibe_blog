// src/app/write/page.js

import InsertForm from '../InsertForm';

export default function WritePage() {
  return (
    <main style={{ backgroundColor: 'var(--background)', minHeight: '100vh', padding: '1rem' }}>
      <h1 style={{ color: 'var(--text-primary)', textAlign: 'center', marginBottom: '2rem' }}>새 글 작성</h1>
      <InsertForm />
      
      <div style={{ 
        marginTop: '2rem', 
        padding: '1.5rem', 
        backgroundColor: 'var(--surface)', 
        borderRadius: '8px',
        border: '1px solid var(--border-light)',
        maxWidth: '800px',
        margin: '2rem auto 0 auto'
      }}>
        <h3 style={{ color: 'var(--text-primary)', marginTop: 0 }}>작성 가이드</h3>
        <ul style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>
          <li>제목은 명확하고 간결하게 작성해주세요</li>
          <li>슬러그는 URL에 사용되므로 영문과 하이픈만 사용하는 것을 권장합니다</li>
          <li>슬러그를 비워두면 제목에서 자동으로 생성됩니다</li>
        </ul>
      </div>
    </main>
  );
} 