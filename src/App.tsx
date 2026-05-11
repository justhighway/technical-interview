import { AuthProvider } from './provider/AuthProvier';
import DashBoard from './components/DashBoard';
import Header from './components/Header';
import LoginForm from './components/LoginForm';
import { useAuth } from './context/authContext';

function AuthConsumer() {
  const { isLoggedIn } = useAuth(); // ✅ Provider 안이라서 OK

  return isLoggedIn ? (
    <div className='w-full'>
      <Header />
      <DashBoard />
    </div>
  ) : (
    <div className='w-dvw flex h-dvh justify-center items-center'>
      <LoginForm />
    </div>
  );
}

// App은 Provider만 렌더
export default function App() {
  return (
    <AuthProvider>
      <AuthConsumer />
    </AuthProvider>
  );
}
