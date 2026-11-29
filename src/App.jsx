// App.jsx - decides what to show: login screen or the app
import { useEffect, useState } from 'react';
import { onUserChange, logout } from './services/authService';
import { useData } from './hooks/useData';
import Nav from './components/Nav';
import { LogoutIcon } from './components/Icons';
import AuthPage from './pages/AuthPage';
import DashboardPage from './pages/DashboardPage';
import AddTransactionPage from './pages/AddTransactionPage';
import HistoryPage from './pages/HistoryPage';
import BudgetsPage from './pages/BudgetsPage';
import CategoriesPage from './pages/CategoriesPage';

export default function App() {
  const [user, setUser] = useState(undefined); // undefined = still checking, null = logged out
  const [page, setPage] = useState('home');

  useEffect(() => onUserChange(setUser), []);
  const data = useData(user ? user.uid : null);

  if (user === undefined) return <p className="center">Loading...</p>;
  if (!user) return <AuthPage />;

  const name = user.email ? user.email.split('@')[0] : 'there';

  return (
    <div className="app">
      <header className="top">
        <div className="greeting">
          <span className="muted">Hello,</span>
          <strong>{name}</strong>
        </div>
        <button className="icon-btn" aria-label="Log out" title="Log out" onClick={() => { logout(); setPage('home'); }}>
          <LogoutIcon />
        </button>
      </header>

      <main className="content">
        {page === 'home' && <DashboardPage data={data} onNavigate={setPage} />}
        {page === 'add' && <AddTransactionPage uid={user.uid} categories={data.categories} />}
        {page === 'history' && <HistoryPage uid={user.uid} data={data} />}
        {page === 'budgets' && <BudgetsPage uid={user.uid} data={data} />}
        {page === 'categories' && <CategoriesPage uid={user.uid} categories={data.categories} />}
      </main>

      <Nav page={page} onChange={setPage} />
    </div>
  );
}
