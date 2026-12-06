import React, { useState } from 'react';
import { CheckCircle2, Heart, Mail, X } from 'lucide-react';
import type { CrochetProduct } from '../types';
import './InquiryModal.css';

interface InquiryModalProps {
  isOpen: boolean;
  product: CrochetProduct | null;
  onClose: () => void;
}

const InquiryModal: React.FC<InquiryModalProps> = ({ isOpen, product, onClose }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const accessKey = import.meta.env.VITE_WEB3FORMS_KEY || '';

  const handleClose = () => {
    setIsSuccess(false);
    setError(null);
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (!accessKey || accessKey === 'YOUR_WEB3FORMS_ACCESS_KEY_HERE') {
      setError(
        'Web3Forms key is not configured yet. Add VITE_WEB3FORMS_KEY in .env (for yarnhandiwork@gmail.com) or email yarnhandiwork@gmail.com directly.'
      );
      return;
    }

    setIsSubmitting(true);
    const form = e.currentTarget;
    const formData = new FormData(form);
    formData.append('access_key', accessKey);
    formData.append(
      'subject',
      product
        ? `New Crochet Order Inquiry: ${product.name}`
        : 'New Custom Crochet Request — Yarn Handiwork'
    );
    formData.append('from_name', 'Yarn Handiwork Website');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });
      const data = await response.json();
      if (data.success) {
        setIsSuccess(true);
        form.reset();
      } else {
        setError(data.message || 'Could not send inquiry. Please try again.');
      }
    } catch {
      setError('Network error while sending. Please check your connection.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="modal-backdrop animate-fade-in" onClick={handleClose}>
      <div className="inquiry-modal animate-slide-up" onClick={(e) => e.stopPropagation()}>
        <div className="inquiry-header">
          <div>
            <h2>{product ? 'Order / Inquire About This Piece' : 'Request Custom Crochet'}</h2>
            <p>Sent straight to yarnhandiwork@gmail.com — no account needed</p>
          </div>
          <button className="modal-close-btn" onClick={handleClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <div className="inquiry-body">
          {isSuccess ? (
            <div className="inquiry-success">
              <CheckCircle2 size={52} color="#2D7A78" style={{ margin: '0 auto' }} />
              <h3>Thank you so much!</h3>
              <p>
                Your crochet request has been sent to Yarn Handiwork. We will reply to
                your email or WhatsApp soon!
              </p>
              <button className="btn btn-primary" onClick={handleClose}>
                Back to Gallery
              </button>
            </div>
          ) : (
            <>
              {product && (
                <div className="selected-piece-banner">
                  <img src={product.image_url} alt={product.name} />
                  <div className="selected-piece-meta">
                    <small>{product.category}</small>
                    <h4>{product.name}</h4>
                    <span>
                      {product.price} • {product.yarn_type || 'Handmade Yarn'}
                    </span>
                  </div>
                </div>
              )}

              <form className="inquiry-form" onSubmit={handleSubmit}>
                {error && (
                  <div className="form-error-box">
                    {error}{' '}
                    <a
                      href={`mailto:yarnhandiwork@gmail.com?subject=${encodeURIComponent(
                        product ? `Crochet Inquiry: ${product.name}` : 'Custom Crochet Request'
                      )}`}
                      style={{ textDecoration: 'underline', fontWeight: 600 }}
                    >
                      Email directly
                    </a>
                  </div>
                )}

                <input
                  type="hidden"
                  name="selected_creation"
                  value={product ? `${product.name} (${product.price})` : 'Custom Crochet Piece'}
                />

                <div className="inquiry-grid">
                  <div className="field-group">
                    <label htmlFor="inq-name">Your Name*</label>
                    <input id="inq-name" type="text" name="name" placeholder="e.g. Ayesha" required />
                  </div>

                  <div className="field-group">
                    <label htmlFor="inq-phone">Phone / WhatsApp*</label>
                    <input id="inq-phone" type="tel" name="phone" placeholder="+91 ..." required />
                  </div>

                  <div className="field-group">
                    <label htmlFor="inq-email">Your Email*</label>
                    <input
                      id="inq-email"
                      type="email"
                      name="email"
                      placeholder="you@example.com"
                      required
                    />
                  </div>

                  <div className="field-group">
                    <label htmlFor="inq-qty">Quantity</label>
                    <input id="inq-qty" type="number" name="quantity" min={1} defaultValue={1} />
                  </div>
                </div>

                <div className="field-group">
                  <label htmlFor="inq-colors">Preferred Colors / Yarn Style</label>
                  <input
                    id="inq-colors"
                    type="text"
                    name="preferred_colors"
                    placeholder="e.g. Cream & dark forest green, or keep as shown"
                  />
                </div>

                <div className="field-group">
                  <label htmlFor="inq-notes">Size, Gift Note, or Custom Details*</label>
                  <textarea
                    id="inq-notes"
                    name="message"
                    rows={3}
                    placeholder="Tell us your size, delivery city, or any special custom touches..."
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-teal"
                  disabled={isSubmitting}
                  style={{ width: '100%', marginTop: '0.35rem' }}
                >
                  <Heart size={16} />
                  {isSubmitting ? 'Sending Inquiry...' : 'Send Crochet Inquiry'}
                </button>

                <p
                  style={{
                    fontSize: '0.78rem',
                    color: 'var(--ink-muted)',
                    textAlign: 'center',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.35rem',
                  }}
                >
                  <Mail size={13} />
                  Direct email: yarnhandiwork@gmail.com
                </p>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default InquiryModal;

