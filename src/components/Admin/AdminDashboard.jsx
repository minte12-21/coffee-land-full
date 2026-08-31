// components/Admin/AdminDashboard.jsx
import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import client from '../../api/client';
import ProductFormModal from './ProductFormModal';
import './Admin.css';


export default function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState('loading'); // loading | ready | error
  const [modalState, setModalState] = useState({ open: false, product: null });
  // Tracks which row's toggle is mid-request, so we can disable just
  // that switch instead of freezing the whole table.
  const [togglingId, setTogglingId] = useState(null);
  const navigate = useNavigate();

  const fetchProducts = useCallback(async () => {
    setStatus('loading');
    try {
      const { data } = await client.get('/admin/products');
      setProducts(data);
      setStatus('ready');
    } catch (err) {
      if (err.response?.status === 401) {
        navigate('/admin/login');
        return;
      }
      console.error('Failed to load admin products:', err);
      setStatus('error');
    }
  }, [navigate]);

  useEffect(() => { fetchProducts(); }, [fetchProducts]);

  const handleLogout = () => {
    localStorage.removeItem('admin_token');
    navigate('/admin/login');
  };

  // Optimistically flips the switch in the UI, then confirms with the
  // server — reverts if the request fails so the UI never lies.
  const handleToggle = async (product) => {
    setTogglingId(product.id);
    const previous = product.is_visible;

    setProducts((prev) =>
      prev.map((p) => (p.id === product.id ? { ...p, is_visible: !previous } : p))
    );

    try {
      await client.patch(`/admin/products/${product.id}/toggle`);
    } catch (err) {
      console.error('Toggle failed:', err);
      setProducts((prev) =>
        prev.map((p) => (p.id === product.id ? { ...p, is_visible: previous } : p))
      );
    } finally {
      setTogglingId(null);
    }
  };

  const handleDelete = async (product) => {
    if (!window.confirm(`Delete "${product.title}"? This can't be undone.`)) return;
    try {
      await client.delete(`/admin/products/${product.id}`);
      setProducts((prev) => prev.filter((p) => p.id !== product.id));
    } catch (err) {
      console.error('Delete failed:', err);
      alert('Failed to delete this product.');
    }
  };

  const handleFormSubmit = async (formData) => {
    if (modalState.product) {
      const { data } = await client.put(`/admin/products/${modalState.product.id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setProducts((prev) => prev.map((p) => (p.id === data.id ? data : p)));
    } else {
      const { data } = await client.post('/admin/products', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setProducts((prev) => [data, ...prev]);
    }
    setModalState({ open: false, product: null });
  };

  return (
    <div className="admin-dashboard">
      <header className="admin-dashboard__header">
        <h1>Product Dashboard</h1>
        <div className="admin-dashboard__actions">
          <button className="admin-btn admin-btn--primary" onClick={() => setModalState({ open: true, product: null })}>
            + Add New Product
          </button>
          <Link className="admin-btn" to="/admin/change-password">Change Password</Link>
          <button className="admin-btn" onClick={handleLogout}>Log Out</button>
        </div>
      </header>

      {status === 'loading' && <p className="menu__status">Loading products…</p>}
      {status === 'error' && <p className="menu__status menu__status--error">Couldn't load products.</p>}

      {status === 'ready' && (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Image</th>
                <th>Title</th>
                <th>Category</th>
                <th>Price</th>
                <th>Visibility</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id} className={!product.is_visible ? 'is-hidden-row' : ''}>
                  <td data-label="Image">
                    <img className="admin-table__thumb" src={product.image_url} alt={product.title} />
                  </td>
                  <td data-label="Title">{product.title}</td>
                  <td data-label="Category">{product.category}</td>
                  <td data-label="Price">{Number(product.price).toFixed(2)} ETB</td>
                  <td data-label="Visibility">
                    <button
                      type="button"
                      className={`toggle-switch ${product.is_visible ? 'toggle-switch--on' : ''}`}
                      role="switch"
                      aria-checked={product.is_visible}
                      aria-label={product.is_visible ? 'Visible — click to hide' : 'Hidden — click to show'}
                      onClick={() => handleToggle(product)}
                      disabled={togglingId === product.id}
                    >
                      <span className="toggle-switch__knob" />
                    </button>
                    <span className="admin-table__status-label">
                      {product.is_visible ? 'Visible' : 'Hidden'}
                    </span>
                  </td>
                  <td data-label="Actions">
                    <div className="admin-table__row-actions">
                      <button className="admin-btn admin-btn--small" onClick={() => setModalState({ open: true, product })}>
                        Edit
                      </button>
                      <button className="admin-btn admin-btn--small admin-btn--danger" onClick={() => handleDelete(product)}>
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {products.length === 0 && (
                <tr><td colSpan={6} style={{ textAlign: 'center', padding: '2rem' }}>No products yet.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {modalState.open && (
        <ProductFormModal
          product={modalState.product}
          onClose={() => setModalState({ open: false, product: null })}
          onSubmit={handleFormSubmit}
        />
      )}
    </div>
  );
}