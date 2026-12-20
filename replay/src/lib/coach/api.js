// Calls to the coach API in deploy/coach_api.py (same origin, session cookie)
async function call(method, path, body) {
  const res = await fetch(`/api/${path}`, {
    method,
    credentials: 'same-origin',
    headers: body !== undefined ? { 'Content-Type': 'application/json' } : {},
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
  let data = {};
  try { data = await res.json(); } catch { /* empty body */ }
  if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
  return data;
}

export const me = () => call('GET', 'auth/me');
export const register = (username, password) => call('POST', 'auth/register', { username, password });
export const login = (username, password) => call('POST', 'auth/login', { username, password });
export const logout = () => call('POST', 'auth/logout', {});
export const myReports = () => call('GET', 'reports');
export const saveReport = (report) => call('POST', 'reports', { report });
export const getReport = (id) => call('GET', `reports/${encodeURIComponent(id)}`);
export const deleteReport = (id) => call('DELETE', `reports/${encodeURIComponent(id)}`);
export const goals = () => call('GET', 'goals');
export const addGoal = (text, area) => call('POST', 'goals', { text, area });
export const deleteGoal = (id) => call('DELETE', `goals/${id}`);

export const shareUrl = (id) => `${window.location.origin}/replay/#/r/${id}`;
export const askGaben = (id) => call('POST', `reports/${encodeURIComponent(id)}/gaben`, {});
