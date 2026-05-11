import { useAuth } from '../context/authContext';

export default function Header() {
  const { user } = useAuth();

  return (
    <div className='w-full flex gap-4 justify-end p-4'>
      <div>
        <span>{user?.name}</span>
        <span>{user?.level}</span>
      </div>
      <button>로그아웃</button>
    </div>
  );
}
