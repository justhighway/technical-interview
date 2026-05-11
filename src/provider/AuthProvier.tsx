import { useReducer, type ReactNode } from 'react';
import { AuthContext, authReducer, initialState } from '../context/authContext';
import { loginAPI } from '../mock/mockData';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  async function login(email: string) {
    dispatch({ type: 'LOGIN_START' });
    try {
      const user = await loginAPI(email);
      dispatch({ type: 'LOGIN_SUCCESS', payload: user });
    } catch (e) {
      dispatch({ type: 'LOGIN_FAIL', payload: (e as Error).message });
    }
  }

  function logout() {
    dispatch({ type: 'LOGOUT' });
  }

  return (
    <AuthContext.Provider value={{ ...state, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
