import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { logoutUser } from '../api/userApi';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    if (!user) return;
    try {
      await logoutUser(user.email);
    } catch {
      // proceed with local logout even if server call fails
    }
    logout();
    navigate('/login');
  }

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">ExpressApp</Link>
      </div>
      <div className="navbar-links">
        {user ? (
          <>
            <Link to="/posts">Posts</Link>
            <Link to="/profile">Profile</Link>
            <button className="btn btn-outline" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
