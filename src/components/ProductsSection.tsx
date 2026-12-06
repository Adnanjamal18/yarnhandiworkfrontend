import React from 'react';
import { Search, Sparkles } from 'lucide-react';
import { CATEGORIES, type CrochetProduct } from '../types';
import './ProductsSection.css';

interface ProductsSectionProps {
  products: CrochetProduct[];
  loading: boolean;
  selectedCategory: string;
  searchQuery: string;
  onSelectCategory: (category: string) => void;
  onSearchChange: (q: string) => void;
  onSelectProduct: (product: CrochetProduct) => void;
}

const ProductsSection: React.FC<ProductsSectionProps> = ({
  products,
  loading,
  selectedCategory,
  searchQuery,
  onSelectCategory,
  onSearchChange,
  onSelectProduct,
}) => {
  return (
    <section className="collection-section" id="collection">
      <div className="container">
        <div className="collection-top">
          <div>
            <span className="collection-eyebrow">The Crochet Gallery</span>
            <h2 className="collection-title">Handmade Creations</h2>
          </div>

          <div className="collection-search">
            <Search size={16} color="#5A625C" />
            <input
              type="text"
              placeholder="Search bunnies, totes, cardigans..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
            />
          </div>
        </div>

        <div className="category-pills" role="tablist" aria-label="Crochet categories">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              className={`category-pill ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => onSelectCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="loading-grid">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="skeleton-card" />
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="empty-state">
            <p style={{ fontSize: '1.05rem', marginBottom: '0.5rem', color: 'var(--ink)' }}>
              No crochet pieces matched your filter.
            </p>
            <p>Try clearing your search or selecting "All" categories.</p>
          </div>
        ) : (
          <div className="crochet-grid">
            {products.map((product) => (
              <article
                key={product.id}
                className="crochet-card"
                onClick={() => onSelectProduct(product)}
              >
                <div className="crochet-card-media">
                  <img src={product.image_url} alt={product.name} loading="lazy" />
                  {product.badge && <span className="crochet-badge">{product.badge}</span>}
                  <span
                    className={`crochet-stock-badge ${!product.in_stock ? 'made-to-order' : ''}`}
                  >
                    {product.in_stock ? 'Available' : 'Made to Order'}
                  </span>
                </div>

                <div className="crochet-card-body">
                  <span className="crochet-cat">{product.category}</span>
                  <h3 className="crochet-name">{product.name}</h3>
                  <p className="crochet-desc">{product.description}</p>

                  <div className="crochet-card-footer">
                    <span className="crochet-price">{product.price || 'Made to Order'}</span>
                    <span className="crochet-tap-cta">
                      <Sparkles size={14} />
                      Tap to Order
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductsSection;

