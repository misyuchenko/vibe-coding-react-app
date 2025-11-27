import { useState } from 'react';
import { useParams } from 'react-router-dom';
import styles from './ProductDetailPage.module.css';

export const ProductDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="container">
      <div className={styles.productDetail}>
        <div className={styles.imageGallery}>
          <div className={styles.mainImage}>
            <div className={styles.imagePlaceholder}>Product Image</div>
          </div>
        </div>

        <div className={styles.productInfo}>
          <h1 className={styles.title}>Product Name</h1>

          <div className={styles.rating}>
            <span className={styles.stars}>★★★★☆</span>
            <span className="text-secondary">(42 reviews)</span>
          </div>

          <div className={styles.price}>
            <span className={styles.currentPrice}>$99.99</span>
            <span className={styles.originalPrice}>$129.99</span>
            <span className="badge badge-success">23% OFF</span>
          </div>

          <p className="text-secondary mt-md mb-md">
            Product description goes here. This is a high-quality product with amazing features.
          </p>

          <div className={styles.stock}>
            <span className="badge badge-success">In Stock</span>
            <span className="text-secondary">Only 12 left</span>
          </div>

          <div className={styles.actions}>
            <div className={styles.quantitySelector}>
              <button
                className="btn btn-secondary btn-sm"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
              >
                -
              </button>
              <span className={styles.quantity}>{quantity}</span>
              <button
                className="btn btn-secondary btn-sm"
                onClick={() => setQuantity(quantity + 1)}
              >
                +
              </button>
            </div>

            <button className="btn btn-primary" style={{ flex: 1 }}>
              Add to Cart
            </button>
          </div>

          <div className={styles.features}>
            <h3 className="mb-md">Key Features</h3>
            <ul className={styles.featuresList}>
              <li>Feature 1</li>
              <li>Feature 2</li>
              <li>Feature 3</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
