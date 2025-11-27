import { useState, FormEvent, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import type { ProductFormData } from '@shared/types';
import styles from './ProductEditPage.module.css';

export const ProductEditPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [formData, setFormData] = useState<Partial<ProductFormData>>({
    name: '',
    description: '',
    price: 0,
    category: '',
    stock: 0,
    inStock: true,
    images: [],
    rating: 5,
    tags: [],
  });

  useEffect(() => {
    console.log('Load product:', id);
  }, [id]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log('Update product:', id, formData);
    navigate(`/products/${id}`);
  };

  const handleChange = (field: keyof ProductFormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      console.log('Delete product:', id);
      navigate('/products');
    }
  };

  return (
    <div className="container">
      <div className={styles.productEdit}>
        <div className={styles.header}>
          <div>
            <h1 className={styles.title}>Edit Product</h1>
            <p className="text-secondary">Update product information</p>
          </div>
          <button
            type="button"
            className="btn btn-outline"
            style={{ color: 'var(--color-error)' }}
            onClick={handleDelete}
          >
            Delete Product
          </button>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formSection}>
            <h2 className={styles.sectionTitle}>Basic Information</h2>

            <div className={styles.formGroup}>
              <label htmlFor="name" className={styles.label}>
                Product Name *
              </label>
              <input
                id="name"
                type="text"
                className="input"
                value={formData.name}
                onChange={(e) => handleChange('name', e.target.value)}
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="description" className={styles.label}>
                Description *
              </label>
              <textarea
                id="description"
                className="input"
                rows={4}
                value={formData.description}
                onChange={(e) => handleChange('description', e.target.value)}
                required
              />
            </div>

            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label htmlFor="category" className={styles.label}>
                  Category *
                </label>
                <input
                  id="category"
                  type="text"
                  className="input"
                  value={formData.category}
                  onChange={(e) => handleChange('category', e.target.value)}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="tags" className={styles.label}>
                  Tags
                </label>
                <input
                  id="tags"
                  type="text"
                  className="input"
                  placeholder="Comma separated"
                />
              </div>
            </div>
          </div>

          <div className={styles.formSection}>
            <h2 className={styles.sectionTitle}>Pricing & Inventory</h2>

            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label htmlFor="price" className={styles.label}>
                  Price *
                </label>
                <input
                  id="price"
                  type="number"
                  className="input"
                  min="0"
                  step="0.01"
                  value={formData.price}
                  onChange={(e) => handleChange('price', parseFloat(e.target.value))}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="originalPrice" className={styles.label}>
                  Original Price
                </label>
                <input
                  id="originalPrice"
                  type="number"
                  className="input"
                  min="0"
                  step="0.01"
                  value={formData.originalPrice || ''}
                  onChange={(e) => handleChange('originalPrice', parseFloat(e.target.value))}
                />
              </div>
            </div>

            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label htmlFor="stock" className={styles.label}>
                  Stock Quantity *
                </label>
                <input
                  id="stock"
                  type="number"
                  className="input"
                  min="0"
                  value={formData.stock}
                  onChange={(e) => handleChange('stock', parseInt(e.target.value))}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>
                  <input
                    type="checkbox"
                    checked={formData.inStock}
                    onChange={(e) => handleChange('inStock', e.target.checked)}
                  />
                  <span style={{ marginLeft: 'var(--spacing-sm)' }}>In Stock</span>
                </label>
              </div>
            </div>
          </div>

          <div className={styles.formActions}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => navigate(`/products/${id}`)}
            >
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductEditPage;
