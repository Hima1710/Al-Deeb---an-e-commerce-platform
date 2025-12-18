import React from 'react';
import { useParams } from 'react-router-dom';
import PRODUCTS from '../data/products';
import { useCart } from '../context/CartContext';

export default function ProductPage() {
  const { id } = useParams();
  const { addToCart } = useCart();

  // Find product across categories
  const all = Object.values(PRODUCTS).flat();
  const product = all.find(p => String(p.id) === String(id));

  if (!product) {
    return (
      <main className="section-p1">
        <h2>Product Not Found</h2>
        <p>المنتج غير موجود</p>
      </main>
    );
  }

  return (
    <main>
      <section id="page-header">
        <h2>#{product.title}</h2>
        <p>تفاصيل المنتج</p>
      </section>

      <section id="product-details" className="section-p1">
        <div className="single-pro-img">
          <img src={product.img} alt={product.title} style={{ width: '100%', borderRadius: '12px' }} />
        </div>
        <div className="single-pro-details">
          <h4>{product.brand}</h4>
          <h2>{product.title}</h2>
          <h4 style={{ color: '#14601b' }}>{product.price.toFixed(2)} EGP</h4>
          <p>{product.desc || 'وصف المنتج غير متوفر.'}</p>

          <div style={{ marginTop: '20px' }}>
            <button className="normal" onClick={() => addToCart(product)} style={{ marginRight: '10px' }}>Add to Cart</button>
          </div>
        </div>
      </section>
    </main>
  );
}
