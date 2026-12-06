import React from 'react';
import { Lock, LogOut, Mail, Sparkles, SlidersHorizontal } from 'lucide-react';
import type { AdminUser } from '../types';
import './Header.css';

interface HeaderProps {
  admin: AdminUser | null;
  onOpenLogin: () => void;
  onOpenStudio: () => void;
  onLogout: () => void;
  onOpenCustomOrder: () => void;
}

const Header: React.FC<HeaderProps> = ({
  admin,
  onOpenLogin,
  onOpenStudio,
  onLogout,
  onOpenCustomOrder,
}) => {
  return (
    <>
      <div className="top-ribbon">
        <div className="container top-ribbon-inner">
          <span className="top-ribbon-tag">
            <Sparkles size={13} />
            Slow-crafted crochet pieces • Made with love
          </span>
          <a href="mailto:yarnhandiwork@gmail.com" className="top-ribbon-email">
            <Mail size={13} />
            yarnhandiwork@gmail.com
          </a>
        </div>
      </div>

      <header className="site-header">
        <div className="container header-inner">
          <a href="#top" className="brand-logo">
            <div className="brand-mark" aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 32 32" fill="none">
                <circle cx="16" cy="16" r="12" stroke="#1B3B2B" strokeWidth="2" />
                <path
                  d="M7 13c5-4 13-3 18 2M6 19c6-3 14-1 20 3M11 6c2 8 7 14 14 17M22 6c-3 7-8 13-14 17"
                  stroke="#2D7A78"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div className="brand-text">
              <span className="brand-name">Yarn Handiwork</span>
              <span className="brand-sub">Crochet Studio</span>
            </div>
          </a>

          <nav className="header-nav">
            <a href="#collection">Collection</a>
            <a href="#story">Our Story</a>
            <a
              href="#custom"
              onClick={(e) => {
                e.preventDefault();
                onOpenCustomOrder();
              }}
            >
              Custom Order
            </a>
          </nav>

          <div className="header-actions">
            {admin ? (
              <>
                <button className="admin-pill-btn active" onClick={onOpenStudio}>
                  <SlidersHorizontal size={15} />
                  Studio Panel
                </button>
                <button
                  className="logout-icon-btn"
                  onClick={onLogout}
                  title="Log out of Studio"
                  aria-label="Log out"
                >
                  <LogOut size={15} />
                </button>
              </>
            ) : (
              <button className="admin-pill-btn" onClick={onOpenLogin}>
                <Lock size={14} />
                Admin Login
              </button>
            )}
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;

