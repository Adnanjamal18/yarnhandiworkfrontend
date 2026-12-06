import React from 'react';
import { Heart, Mail } from 'lucide-react';
import './Footer.css';

interface FooterProps {
  onOpenCustomOrder: () => void;
  onOpenLogin: () => void;
}

const Footer: React.FC<FooterProps> = ({ onOpenCustomOrder, onOpenLogin }) => {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <h3>Yarn Handiwork</h3>
            <p>
              Cozy, feminine, slow-crafted crochet pieces made one stitch at a time.
              Browse freely and tap any piece to send a custom order inquiry.
            </p>
          </div>

          <div className="footer-col">
            <h4>Explore</h4>
            <ul>
              <li><a href="#collection">Crochet Collection</a></li>
              <li><a href="#story">Our Story</a></li>
              <li>
                <a
                  href="#custom"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenCustomOrder();
                  }}
                >
                  Request Custom Piece
                </a>
              </li>
              <li>
                <a
                  href="#admin"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenLogin();
                  }}
                >
                  Studio Admin Login
                </a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Get in Touch</h4>
            <ul>
              <li>
                <a href="mailto:yarnhandiwork@gmail.com" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Mail size={14} />
                  yarnhandiwork@gmail.com
                </a>
              </li>
              <li>Handmade &amp; Made to Order</li>
              <li>Custom colors welcome</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Yarn Handiwork. All rights reserved.</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
            Made with <Heart size={13} color="#8FD4D1" fill="#8FD4D1" /> for every stitch
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

