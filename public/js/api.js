document.title = document.title.replace(/Agora/gi, 'Wanderer');
document.querySelectorAll('.brand').forEach(brand => {
  brand.querySelector('.brand-mark').textContent = 'w';
  brand.querySelector('span:last-child').textContent = 'wanderer';
});

const API = {
  async request(path, options = {}) {
    const token = localStorage.getItem('agora-token');
    const response = await fetch(`/api${path}`, { ...options, headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}), ...options.headers } });
    if (!response.ok) { const body = await response.json().catch(() => ({})); throw new Error(body.message || 'Request failed'); }
    return response.json();
  },
  getPosts() { return this.request('/posts'); },
  createPost(content) { return this.request('/posts', { method: 'POST', body: JSON.stringify({ content }) }); },
  toggleLike(id, liked) { return this.request(`/posts/${id}/like`, { method: liked ? 'DELETE' : 'POST' }); },
  addComment(id, content) { return this.request(`/posts/${id}/comments`, { method: 'POST', body: JSON.stringify({ content }) }); },
  getCurrentUser() { return this.request('/auth/me').then(result => result.user); },
  getUser(id) { return this.request(`/users/${id}`).then(result => result.user); },
  updateProfile(id, profile) { return this.request(`/users/${id}`, { method: 'PUT', body: JSON.stringify(profile) }).then(result => result.user); },
  toggleFollow(id, following) { return this.request(`/users/${id}/follow`, { method: following ? 'DELETE' : 'POST' }); },
  async register(user) { const result = await this.request('/auth/register', { method: 'POST', body: JSON.stringify(user) }); localStorage.setItem('agora-token', result.token); return result.user; },
  async login(identity, password) { const result = await this.request('/auth/login', { method: 'POST', body: JSON.stringify({ email: identity, password }) }); localStorage.setItem('agora-token', result.token); return result.user; },
  logout() { localStorage.removeItem('agora-session'); localStorage.removeItem('agora-token'); window.location.href = '/login.html'; }
};

function showToast(message) { const toast = document.getElementById('toast'); if (!toast) return; toast.textContent = message; toast.classList.add('show'); window.setTimeout(() => toast.classList.remove('show'), 2200); }
