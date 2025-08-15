# Next.js 블로그

Next.js와 Supabase를 사용하여 만든 블로그 애플리케이션입니다.

## 🚀 주요 기능

- 📝 블로그 글 작성 및 관리
- 🌓 자동 다크모드 지원
- 📱 반응형 디자인
- ⚡ 실시간 데이터 업데이트

## 🛠️ 기술 스택

- **Frontend**: Next.js 14, React
- **Database**: Supabase (PostgreSQL)
- **Styling**: CSS-in-JS
- **Deployment**: Vercel, Netlify 등

## 📋 설치 및 실행

### 1. 의존성 설치
```bash
npm install
```

### 2. 환경 변수 설정
프로젝트 루트에 `.env.local` 파일을 생성하고 다음 내용을 추가하세요:

```env
# Supabase 설정
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here

# 환경 설정
NODE_ENV=development
```

### 3. Supabase 설정
1. [Supabase](https://supabase.com)에서 새 프로젝트 생성
2. SQL 편집기에서 다음 SQL 실행:

```sql
-- posts 테이블 생성
CREATE TABLE IF NOT EXISTS public.posts (
    id BIGSERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- RLS 비활성화 (개발용)
ALTER TABLE public.posts DISABLE ROW LEVEL SECURITY;
```

### 4. 개발 서버 실행
```bash
npm run dev
```

## 🚀 배포

### 배포 전 체크리스트
- [ ] 디버깅 정보 제거 ✅
- [ ] 환경 변수 설정
- [ ] 에러 처리 개선 ✅
- [ ] 프로덕션 빌드 테스트

### Vercel 배포
1. GitHub에 코드 푸시
2. [Vercel](https://vercel.com)에서 새 프로젝트 생성
3. 환경 변수 설정
4. 배포

### Netlify 배포
1. GitHub에 코드 푸시
2. [Netlify](https://netlify.com)에서 새 사이트 생성
3. 환경 변수 설정
4. 배포

## 📁 프로젝트 구조

```
src/
├── app/                 # Next.js App Router
│   ├── page.js         # 메인 페이지
│   ├── write/          # 글 작성 페이지
│   └── posts/[slug]/   # 글 상세 페이지
├── components/          # 재사용 가능한 컴포넌트
├── contexts/           # React Context
├── hooks/              # 커스텀 훅
├── lib/                # 유틸리티 및 설정
└── styles/             # 테마 및 스타일
```

## 🌓 테마 시스템

- **자동 테마 감지**: 사용자의 시스템 설정에 따라 자동 적용
- **수동 테마 전환**: 🌙/☀️ 버튼으로 수동 전환
- **부드러운 전환**: 0.3초 애니메이션 효과

## 🔒 보안 고려사항

- Supabase RLS 정책 설정 (프로덕션용)
- 환경 변수 보안 관리
- 사용자 입력 검증

## 📝 라이선스

MIT License

## 🤝 기여

버그 리포트나 기능 제안은 이슈로 등록해주세요.
