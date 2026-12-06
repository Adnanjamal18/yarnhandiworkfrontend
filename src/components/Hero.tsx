import React from 'react';
import { ArrowDownRight, Heart, Sparkles } from 'lucide-react';
import type { CrochetProduct } from '../types';
import './Hero.css';

interface HeroProps {
  featuredProduct?: CrochetProduct;
  onSelectProduct: (product: CrochetProduct) => void;
  onOpenCustomOrder: () => void;
}

const Hero: React.FC<HeroProps> = ({
  featuredProduct,
  onSelectProduct,
  onOpenCustomOrder,
}) => {
  return (
    <section className="hero-section" id="top">
      <div className="container hero-grid">
        <div>
          <div className="hero-pill">
            <Sparkles size={14} />
            Hand-stitched in small, cozy batches
          </div>
          <h1 className="hero-title">
            Soft Loops, <em>Timeless</em> Stitches &amp; Cozy Keepsakes.
          </h1>
          <p className="hero-subtitle">
            Welcome to Yarn Handiwork — a cozy little corner of handmade crochet
            cardigans, dreamy amigurumi, market totes, and forever blooms. Tap any
            piece below to request yours or customize your favorite colors.
          </p>

          <div className="hero-cta-row">
            <a href="#collection" className="btn btn-primary">
              Explore Creations
              <ArrowDownRight size={17} />
            </a>
            <button className="btn btn-teal" onClick={onOpenCustomOrder}>
              <Heart size={16} />
              Request Custom Piece
            </button>
          </div>

          <div className="hero-highlights">
            <div className="hero-highlight-item">
              <span className="hero-highlight-dot" />
              100% Handmade with love
            </div>
            <div className="hero-highlight-item">
              <span className="hero-highlight-dot" />
              Custom colors &amp; sizing
            </div>
            <div className="hero-highlight-item">
              <span className="hero-highlight-dot" />
              No account needed to order
            </div>
          </div>
        </div>

        <div className="hero-showcase">
          <div
            className="hero-arch-card"
            style={{ cursor: featuredProduct ? 'pointer' : 'default' }}
            onClick={() => featuredProduct && onSelectProduct(featuredProduct)}
          >
            <div className="hero-arch-inner">
              <img
                src={featuredProduct?.image_url || '/samples/daisy-cardigan.svg'}
                alt={featuredProduct?.name || 'Featured Crochet Creation'}
                className="hero-arch-img"
              />
              <div className="hero-arch-caption">
                <div>
                  <h3>{featuredProduct?.name || 'Sage & Cream Daisy Cardigan'}</h3>
                  <span>
                    {featuredProduct ? `Tap to inquire • ${featuredProduct.price}` : 'Handmade Studio Pick'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="hero-studio-note">
            <div>
              <strong>Every Stitch Counts</strong>
              Made to order in your palette
            </div>
            <span className="hero-studio-note-tag">Custom Colors</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

