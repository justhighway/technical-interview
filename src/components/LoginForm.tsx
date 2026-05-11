import { useAuth } from '../context/authContext';
import { useState } from 'react';

export default function LoginForm() {
  const { login, error, isLoading } = useAuth();
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');

  return (
    <div className='flex flex-col gap-4 w-2xl'>
      <input
        className='w-full p-3 rounded-2xl border'
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        className='w-full p-3 rounded-2xl border'
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button
        className='w-full p-3 rounded-2xl  bg-blue-500 text-white font-bold'
        onClick={() => login(email)}
        disabled={isLoading}
      >
        {isLoading ? '로그인 중...' : '로그인'}
      </button>

      {error && <div>{error}</div>}
    </div>
  );
}
