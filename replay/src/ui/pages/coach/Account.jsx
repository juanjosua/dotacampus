import React, { useEffect, useState } from 'react';

import * as api from '../../../lib/coach/api.js';

// Who is logged in: undefined while loading, null when logged out, else the username
export const useAccount = () => {
  const [username, setUsername] = useState(undefined);
  useEffect(() => {
    api.me().then((d) => setUsername(d.username)).catch(() => setUsername(null));
  }, []);
  return [username, setUsername];
};

export const LoginBox = ({ onLogin, why }) => {
  const [mode, setMode] = useState('login');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const d = await (mode === 'login' ? api.login : api.register)(username, password);
      onLogin(d.username);
    } catch (err) {
      setError(err.message);
    }
    setBusy(false);
  };

  const field = { padding: '6px 8px', background: '#0d0d10', color: '#fff', border: '1px solid #a3a5ae', borderRadius: 6 };
  return (
    <form className="card" onSubmit={submit} style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
      <strong style={{ width: '100%' }}>{why}</strong>
      <label>
        <span className="muted">Username </span>
        <input style={field} value={username} onChange={(e) => setUsername(e.target.value)} autoComplete="username" required />
      </label>
      <label>
        <span className="muted">Password </span>
        <input
          style={field}
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
          minLength={8}
          required
        />
      </label>
      <button type="submit" className="pick" disabled={busy}>{mode === 'login' ? 'Log in' : 'Create account'}</button>
      <button type="button" className="pick" onClick={() => setMode(mode === 'login' ? 'register' : 'login')}>
        {mode === 'login' ? 'New here? Create an account' : 'Have an account? Log in'}
      </button>
      {error && <span style={{ color: '#e3402a', width: '100%' }}>{error}</span>}
    </form>
  );
};

export const AccountBar = ({ username, setUsername }) => {
  if (!username) return null;
  const out = async () => { await api.logout().catch(() => {}); setUsername(null); };
  return (
    <span className="muted">
      Logged in as <strong style={{ color: '#ffd98a' }}>{username}</strong>
      {' '}<button type="button" className="pick" style={{ padding: '2px 8px' }} onClick={out}>Log out</button>
    </span>
  );
};
