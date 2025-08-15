-- posts 테이블 생성
CREATE TABLE IF NOT EXISTS public.posts (
    id BIGSERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- RLS (Row Level Security) 활성화
ALTER TABLE public.posts ENABLE ROW LEVEL SECURITY;

-- 모든 사용자가 글을 읽을 수 있도록 정책 설정
CREATE POLICY "Allow public read access" ON public.posts
    FOR SELECT USING (true);

-- 인증된 사용자가 글을 작성할 수 있도록 정책 설정
CREATE POLICY "Allow authenticated insert" ON public.posts
    FOR INSERT WITH CHECK (auth.role() = 'authenticated');

-- 인증된 사용자가 자신이 작성한 글을 수정/삭제할 수 있도록 정책 설정
CREATE POLICY "Allow authenticated update" ON public.posts
    FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "Allow authenticated delete" ON public.posts
    FOR DELETE USING (auth.role() = 'authenticated');

-- updated_at 컬럼을 자동으로 업데이트하는 함수
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- updated_at 트리거 생성
CREATE TRIGGER update_posts_updated_at 
    BEFORE UPDATE ON public.posts 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column(); 