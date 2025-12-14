const BASE = 'http://localhost:4000/api';

async function request(path, opts = {}) {
  const res = await fetch(`${BASE}${path}`, {
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    ...opts
  });
  const data = await res.json().catch(()=>({}));
  if (!res.ok) throw data;
  return data;
}

export default request;
