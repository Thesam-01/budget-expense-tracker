// AuthPage.jsx - register, log in, reset password (FR1, FR2)
import { useState } from 'react';
import { register, login, resetPassword } from '../services/authService';
import { CardIcon } from '../components/Icons';

export default function AuthPage() {
  const [mode, setMode] = useState('login'); // login | register | reset
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState(null);
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage(null);
    setBusy(true);
    try {
      if (mode === 'login') await login(email, password);
      else if (mode === 'register') await register(email, password);
      else {
        await resetPassword(email);
        setMessage({ type: 'ok', text: 'If that email is registered, a reset link has been sent.' });
      }
    } catch (err) {
      setMessage({ type: 'error', text: err.message });
    }
    setBusy(false);
  }

  const titles = { login: 'Log in', register: 'Create account', reset: 'Reset password' };
  const go = (m) => () => { setMode(m); setMessage(null); };

  return (
    <main className="auth">
      <div className="logo"><CardIcon /></div>
      <h1>Budget and Expense Tracker</h1>
      <p className="muted center-text">Track your money and stay within your budget.</p>

      <div className="block">
        <h2>{titles[mode]}</h2>
        <form onSubmit={handleSubmit} className="form">
          <label>Email
            <input type="email" placeholder="name@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
          </label>
          {mode !== 'reset' && (
            <label>Password
              <input type="password" placeholder="At least 6 characters" value={password}
                onChange={(e) => setPassword(e.target.value)} />
            </label>
          )}
          {message && <p className={'msg ' + message.type}>{message.text}</p>}
          <button type="submit" className="primary" disabled={busy}>
            {busy ? 'Please wait...' : mode === 'reset' ? 'Send reset link' : titles[mode]}
          </button>
        </form>
      </div>

      <div className="links">
        {mode !== 'login' && <button className="link" onClick={go('login')}>Back to log in</button>}
        {mode === 'login' && <button className="link" onClick={go('register')}>New here? Register</button>}
        {mode === 'login' && <button className="link" onClick={go('reset')}>Forgot password?</button>}
      </div>
    </main>
  );
}
