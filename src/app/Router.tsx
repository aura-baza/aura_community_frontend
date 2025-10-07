import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Login } from '../features/auth/Login';

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login onLogin={() => console.log('Login OK')} />} />
      </Routes>
    </BrowserRouter>
  );
}
