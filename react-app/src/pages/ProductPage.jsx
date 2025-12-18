import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import PRODUCTS from '../data/products';
import { useCart } from '../context/CartContext';

export default function ProductPage() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const base = import.meta.env.VITE_API_BASE || '';
    if (!base) {
      // use local data
      const all = Object.values(PRODUCTS).flat();
      const p = all.find(p => String(p.id) === String(id));
      setProduct(p ? {
        id: p.id,
        title: p.title,
        price: p.price,
        img: p.img,
        brand: p.brand,
        desc: p.desc
      } : null);
      setLoading(false);
      return;
    }

    // fetch from backend API
    (async () => {
      try {
        const res = await fetch(`${base.replace(/\/$/, '')}/api/products/${id}`);
        if (!res.ok) throw new Error('Failed to fetch product');
        const data = await res.json();
        setProduct({
          id: data.id,
          title: data.title,
          price: data.price,
          img: data.images,
          brand: 'adidas',
          desc: data.description
        });
      } catch (err) {
        console.warn('Product fetch failed, using local data', err.message);
        const all = Object.values(PRODUCTS).flat();
        const p = all.find(p => String(p.id) === String(id));
        setProduct(p ? {
          id: p.id,
          title: p.title,
          price: p.price,
          img: p.img,
          brand: p.brand,
          desc: p.desc
        } : null);
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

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
