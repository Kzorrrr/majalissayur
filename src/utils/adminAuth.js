// Simple admin authentication using localStorage
// No external dependencies required

const ADMIN_SESSION_KEY = 'majelis_admin_session';
const ADMIN_CREDENTIALS = {
  username: 'admin',
  password: 'admin123' // Change this in production
};

export const adminLogin = (username, password) => {
  if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
    localStorage.setItem(ADMIN_SESSION_KEY, 'authenticated');
    return true;
  }
  return false;
};

export const adminLogout = () => {
  localStorage.removeItem(ADMIN_SESSION_KEY);
};

export const isAdminAuthenticated = () => {
  return localStorage.getItem(ADMIN_SESSION_KEY) === 'authenticated';
};
