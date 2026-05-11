export interface Lesson {
  id: number;
  title: string;
  category: 'phonics' | 'reading' | 'grammer';
  duration: number; //분
  done: boolean;
}

export interface User {
  id: number;
  name: string;
  level: number;
}

export async function loginAPI(email: string): Promise<User> {
  await new Promise((res) => setTimeout(res, 1000));
  if (email === 'error@test.com') throw new Error('로그인 실패');
  return { id: 1, name: '박재현', level: 3 };
}

export async function fetchLessons(): Promise<Lesson[]> {
  await new Promise((res) => setTimeout(res, 800));
  return Array.from({ length: 20 }, (_, i) => ({
    id: i + 1,
    title: `${['파닉스', '리딩', '그래머'][i % 3]} ${i + 1}강`,
    category: (['phonics', 'reading', 'grammer'] as const)[i % 3],
    duration: [10, 15, 20, 25][i % 4],
    done: i < 5,
  }));
}

export async function completeLesson(id: number): Promise<void> {
  await new Promise((res) => setTimeout(res, 600));
  if (Math.random() < 0.3) throw new Error('서버 오류');
}
