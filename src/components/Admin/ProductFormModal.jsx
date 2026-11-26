// components/Admin/ProductFormModal.jsx
import { useState } from 'react';
import './Admin.css';

const CATEGORIES = ['Breakfast', 'Lunch', 'Dinner', 'Drinks', 'Rooms', 'General'];

// A single modal reused for both "create" and "edit" — if `product`
// is passed, the form is pre-filled and submits as an update;
// otherwise it submits as a new product.
export default function ProductFormModal({ product, onClose, onSubmit }) {
  const isEditing = Boolean(product);

  const [form, setForm] = useState({
    title: product?.title || '',
    title_am: product?.title_am || '',
    description: product?.description || '',
    description_am: product?.description_am || '',
    price: product?.price ?? '',
    category: product?.category || CATEGORIES[0],
  });
  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState(product?.image_url || null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!isEditing && !imageFile) {
      setError('Please choose a product image.');
      return;
    }

    const formData = new FormData();
    formData.append('title', form.title);
    formData.append('title_am', form.title_am.trim());
    formData.append('description', form.description);
    formData.append('description_am', form.description_am.trim());
    formData.append('price', form.price);
    formData.append('category', form.category);
    if (imageFile) formData.append('image', imageFile);

    setSaving(true);
    try {
      await onSubmit(formData);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save product.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="admin-modal__backdrop" onClick={onClose}>
      <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
        <div className="admin-modal__header">
          <h2>{isEditing ? 'Edit Product' : 'Add New Product'}</h2>
          <button type="button" className="admin-modal__close" onClick={onClose} aria-label="Close">✕</button>
        </div>

        <form className="admin-form" onSubmit={handleSubmit}>
          <label htmlFor="pf-title">Title</label>
          <input id="pf-title" name="title" type="text" value={form.title} onChange={handleChange} required />

          <label htmlFor="pf-title-am">Title (Amharic) — አማርኛ ስም</label>
          <input
            id="pf-title-am"
            name="title_am"
            type="text"
            lang="am"
            placeholder="የምግቡ ስም"
            value={form.title_am}
            onChange={handleChange}
          />

          <label htmlFor="pf-description">Description</label>
          <textarea id="pf-description" name="description" rows={3} value={form.description} onChange={handleChange} />

          <label htmlFor="pf-description-am">Description (Amharic) — አማርኛ መግለጫ</label>
          <textarea
            id="pf-description-am"
            name="description_am"
            rows={3}
            lang="am"
            placeholder="የምግቡ መግለጫ"
            value={form.description_am}
            onChange={handleChange}
          />

          <div className="admin-form__row">
            <div>
              <label htmlFor="pf-price">Price (ETB)</label>
              <input id="pf-price" name="price" type="number" min="0" step="0.01" value={form.price} onChange={handleChange} required />
            </div>
            <div>
              <label htmlFor="pf-category">Category</label>
              <select id="pf-category" name="category" value={form.category} onChange={handleChange}>
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>

          <label htmlFor="pf-image">Product Image {isEditing && '(leave empty to keep current)'}</label>
          <input id="pf-image" type="file" accept="image/png, image/jpeg, image/webp" onChange={handleImageChange} />

          {preview && (
            <div className="admin-form__preview">
              <img src={preview} alt="Preview" />
            </div>
          )}

          {error && <p className="admin-login__error">{error}</p>}

          <div className="admin-modal__actions">
            <button type="button" className="admin-btn" onClick={onClose}>Cancel</button>
            <button type="submit" className="admin-btn admin-btn--primary" disabled={saving}>
              {saving ? 'Saving…' : isEditing ? 'Save Changes' : 'Create Product'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}