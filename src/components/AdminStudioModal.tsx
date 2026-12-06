import React, { useState } from 'react';
import { Pencil, Plus, Trash2, Upload, X } from 'lucide-react';
import { createProductApi, deleteProductApi, updateProductApi } from '../api';
import { CATEGORIES, type CrochetProduct } from '../types';
import './AdminStudioModal.css';

interface AdminStudioModalProps {
  isOpen: boolean;
  products: CrochetProduct[];
  onClose: () => void;
  onProductsChanged: () => Promise<void>;
}

const EMPTY_FORM = {
  name: '',
  category: 'Amigurumi & Plushies',
  price: '$28',
  description: '',
  yarn_type: '100% Soft Cotton',
  dimensions: '',
  image_url: '/samples/mint-bunny.svg',
  badge: 'Handmade',
  is_featured: false,
  in_stock: true,
};

function compressImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxSide = 900;
        let { width, height } = img;
        if (width > maxSide || height > maxSide) {
          if (width > height) {
            height = Math.round((height * maxSide) / width);
            width = maxSide;
          } else {
            width = Math.round((width * maxSide) / height);
            height = maxSide;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas not supported'));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.onerror = () => reject(new Error('Could not read image file'));
      img.src = String(reader.result);
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
}

const AdminStudioModal: React.FC<AdminStudioModalProps> = ({
  isOpen,
  products,
  onClose,
  onProductsChanged,
}) => {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const editableCategories = CATEGORIES.filter((c) => c !== 'All');

  const startEdit = (product: CrochetProduct) => {
    setEditingId(product.id);
    setForm({
      name: product.name,
      category: product.category,
      price: product.price,
      description: product.description,
      yarn_type: product.yarn_type || '',
      dimensions: product.dimensions || '',
      image_url: product.image_url,
      badge: product.badge || 'Handmade',
      is_featured: product.is_featured,
      in_stock: product.in_stock,
    });
    setError(null);
    setStatusMsg(null);
  };

  const resetForm = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setError(null);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressImageToDataUrl(file);
      setForm((prev) => ({ ...prev, image_url: compressed }));
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Image upload failed.');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    setStatusMsg(null);

    try {
      if (editingId) {
        await updateProductApi(editingId, form);
        setStatusMsg('Creation updated!');
      } else {
        await createProductApi(form);
        setStatusMsg('New crochet creation added to gallery!');
      }
      resetForm();
      await onProductsChanged();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save creation.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (product: CrochetProduct) => {
    if (!window.confirm(`Remove "${product.name}" from the gallery?`)) return;
    try {
      await deleteProductApi(product.id);
      if (editingId === product.id) resetForm();
      await onProductsChanged();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete creation.');
    }
  };

  return (
    <div className="modal-backdrop animate-fade-in" onClick={onClose}>
      <div className="studio-modal animate-slide-up" onClick={(e) => e.stopPropagation()}>
        <div className="studio-header">
          <div>
            <h2>Yarn Handiwork — Studio Panel</h2>
            <p>Add new crochet creations, upload photos, or update existing pieces</p>
          </div>
          <button className="modal-close-btn" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <div className="studio-body">
          <form className="studio-panel-card" onSubmit={handleSubmit}>
            <div className="studio-panel-title">
              <h3>{editingId ? 'Edit Creation' : 'Add New Creation'}</h3>
              {editingId && (
                <button type="button" className="btn btn-outline" style={{ padding: '0.35rem 0.8rem', fontSize: '0.78rem' }} onClick={resetForm}>
                  + New Piece
                </button>
              )}
            </div>

            {error && <div className="form-error-box">{error}</div>}
            {statusMsg && (
              <div
                style={{
                  background: 'var(--teal-soft)',
                  color: 'var(--dark-green)',
                  padding: '0.6rem 0.85rem',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.84rem',
                  fontWeight: 600,
                }}
              >
                {statusMsg}
              </div>
            )}

            <div className="field-group">
              <label>Creation Name*</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. Cream Bow Tote Bag"
                required
              />
            </div>

            <div className="inquiry-grid">
              <div className="field-group">
                <label>Category*</label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                >
                  {editableCategories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field-group">
                <label>Price*</label>
                <input
                  type="text"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                  placeholder="e.g. $35 or Made to Order"
                  required
                />
              </div>
            </div>

            <div className="inquiry-grid">
              <div className="field-group">
                <label>Yarn Type</label>
                <input
                  type="text"
                  value={form.yarn_type}
                  onChange={(e) => setForm({ ...form, yarn_type: e.target.value })}
                  placeholder="e.g. Milk Cotton"
                />
              </div>

              <div className="field-group">
                <label>Badge</label>
                <input
                  type="text"
                  value={form.badge}
                  onChange={(e) => setForm({ ...form, badge: e.target.value })}
                  placeholder="e.g. Handmade, Bestseller"
                />
              </div>
            </div>

            <div className="field-group">
              <label>Photo (Upload from device or paste URL)*</label>
              <div className="image-upload-box">
                <img src={form.image_url} alt="Preview" className="image-preview-thumb" />
                <div className="upload-actions">
                  <label className="file-input-label">
                    <Upload size={14} />
                    Upload Photo
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      style={{ display: 'none' }}
                    />
                  </label>
                  <input
                    type="text"
                    value={form.image_url.startsWith('data:') ? '' : form.image_url}
                    onChange={(e) => setForm({ ...form, image_url: e.target.value })}
                    placeholder="Or paste an image URL..."
                    style={{
                      padding: '0.45rem 0.65rem',
                      borderRadius: '8px',
                      border: '1px solid var(--border-strong)',
                      fontSize: '0.8rem',
                      background: 'var(--cream-card)',
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="field-group">
              <label>Description*</label>
              <textarea
                rows={3}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="Describe the stitches, colors, size, and vibe..."
                required
              />
            </div>

            <div className="checkbox-row">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={form.in_stock}
                  onChange={(e) => setForm({ ...form, in_stock: e.target.checked })}
                />
                Available Now
              </label>
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={form.is_featured}
                  onChange={(e) => setForm({ ...form, is_featured: e.target.checked })}
                />
                Featured Pick
              </label>
            </div>

            <button type="submit" className="btn btn-primary" disabled={saving}>
              <Plus size={16} />
              {saving
                ? 'Saving...'
                : editingId
                  ? 'Save Changes'
                  : 'Publish to Gallery'}
            </button>
          </form>

          <div className="studio-panel-card">
            <div className="studio-panel-title">
              <h3>Your Catalog ({products.length})</h3>
            </div>

            <div className="studio-list">
              {products.map((item) => (
                <div key={item.id} className="studio-list-item">
                  <img src={item.image_url} alt={item.name} />
                  <div className="studio-item-info">
                    <h4>{item.name}</h4>
                    <span>
                      {item.category} • {item.price}
                    </span>
                  </div>
                  <div className="studio-item-actions">
                    <button
                      type="button"
                      className="icon-action-btn"
                      onClick={() => startEdit(item)}
                      title="Edit"
                      aria-label={`Edit ${item.name}`}
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      type="button"
                      className="icon-action-btn danger"
                      onClick={() => handleDelete(item)}
                      title="Delete"
                      aria-label={`Delete ${item.name}`}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminStudioModal;

