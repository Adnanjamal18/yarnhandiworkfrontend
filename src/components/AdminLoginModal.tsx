import React, { useState } from 'react';
import { Lock, X } from 'lucide-react';
import { loginAdmin, setStoredToken } from '../api';
import type { AdminUser } from '../types';
import './AdminLoginModal.css';

interface AdminLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (admin: AdminUser) => void;
}

const AdminLoginModal: React.FC<AdminLoginModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const [email, setEmail] = useState('yarnhandiwork@gmail.com');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const { token, admin } = await loginAdmin(email, password);
      setStoredToken(token);
      setPassword('');
      onSuccess(admin);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-backdrop animate-fade-in" onClick={onClose}>
      <div className="admin-login-modal animate-slide-up" onClick={(e) => e.stopPropagation()}>
        <div className="admin-login-header">
          <div>
            <h2>Studio Admin Login</h2>
            <p>Only for the shop owner to add or edit crochets</p>
          </div>
          <button className="modal-close-btn" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <form className="admin-login-body" onSubmit={handleSubmit}>
          <div className="admin-note">
            Visitors never need to log in to browse or send order inquiries.
          </div>

          {error && <div className="form-error-box">{error}</div>}

          <div className="field-group">
            <label htmlFor="admin-email">Studio Email</label>
            <input
              id="admin-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="field-group">
            <label htmlFor="admin-password">Password</label>
            <input
              id="admin-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter studio password"
              required
            />
          </div>

          <button type="submit" className="btn btn-primary" disabled={loading} style={{ width: '100%' }}>
            <Lock size={15} />
            {loading ? 'Signing in...' : 'Open Studio Panel'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminLoginModal;

