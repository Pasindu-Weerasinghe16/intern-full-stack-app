import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { logoutUser, deleteUser } from '../api/userApi';
import { useAuth } from '../context/AuthContext';

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [logoutLoading, setLogoutLoading] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [error, setError] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);

  if (!user) return null;

  async function handleLogout() {
    setError('');
    setLogoutLoading(true);
    try {
      await logoutUser(user!.email);
    } catch {
      // proceed regardless
    } finally {
      setLogoutLoading(false);
    }
    logout();
    navigate('/login');
  }

  async function handleDelete() {
    setError('');
    setDeleteLoading(true);
    try {
      await deleteUser(user!.id);
      logout();
      navigate('/register');
    } catch (err: unknown) {
      if (err && typeof err === 'object' && 'response' in err) {
        const axiosErr = err as { response?: { data?: { message?: string } } };
        setError(axiosErr.response?.data?.message ?? 'Failed to delete account');
      } else {
        setError('Failed to delete account');
      }
      setDeleteLoading(false);
      setConfirmDelete(false);
    }
  }

  return (
    <div className="page">
      <div className="profile-card">
        <div className="profile-avatar">
          {user.username.charAt(0).toUpperCase()}
        </div>
        <h1 className="profile-name">{user.username}</h1>
        <p className="profile-email">{user.email}</p>
        <p className="profile-id">ID: {user.id}</p>

        {error && <p className="error-text">{error}</p>}

        <div className="profile-actions">
          <button
            className="btn btn-outline"
            onClick={handleLogout}
            disabled={logoutLoading}
          >
            {logoutLoading ? 'Logging out…' : 'Logout'}
          </button>

          {!confirmDelete ? (
            <button
              className="btn btn-danger"
              onClick={() => setConfirmDelete(true)}
            >
              Delete Account
            </button>
          ) : (
            <div className="confirm-delete">
              <p>Are you sure? This cannot be undone.</p>
              <div className="confirm-actions">
                <button
                  className="btn btn-danger"
                  onClick={handleDelete}
                  disabled={deleteLoading}
                >
                  {deleteLoading ? 'Deleting…' : 'Yes, delete'}
                </button>
                <button
                  className="btn btn-outline"
                  onClick={() => setConfirmDelete(false)}
                  disabled={deleteLoading}
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
