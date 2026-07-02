// Single source of truth for all backend communication.
// The base URL comes from an environment variable so the same code
// works locally and in production without edits.
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

/**
 * Small wrapper around fetch that:
 *  - prefixes the API base URL
 *  - sets JSON headers
 *  - throws an Error with the server's message on non-2xx responses
 */
async function request(path, options = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });

  const body = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(body.message || `Request failed (${res.status})`);
  }
  return body;
}

export const fetchTasks = ({ status, priority, sort, order } = {}) => {
  const params = new URLSearchParams();
  if (status) params.set('status', status);
  if (priority) params.set('priority', priority);
  if (sort) params.set('sort', sort);
  if (order) params.set('order', order);
  const qs = params.toString();
  return request(`/tasks${qs ? `?${qs}` : ''}`);
};

export const createTask = (task) =>
  request('/tasks', { method: 'POST', body: JSON.stringify(task) });

export const updateTask = (id, updates) =>
  request(`/tasks/${id}`, { method: 'PUT', body: JSON.stringify(updates) });

export const deleteTask = (id) => request(`/tasks/${id}`, { method: 'DELETE' });
