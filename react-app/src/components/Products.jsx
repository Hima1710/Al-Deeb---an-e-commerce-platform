import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import PRODUCTS from '../data/products';

export function ProductCard({ product, onAddToCart }) {
  const [showToast, setShowToast] = useState(false);

  const handleAddToCart = () => {
    onAddToCart(product);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  return (
    <div className="pro">
      <Link to={`/product/${product.id}`}>
        <img src={product.img} alt={product.title} />
      </Link>
      <div className="des">
        <span>{product.brand}</span>
        <h5>
          <Link to={`/product/${product.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>{product.title}</Link>
        </h5>
        <div className="star">
          {[...Array(5)].map((_, i) => <i key={i} className="fas fa-star"></i>)}
        </div>
        <h4>{product.price.toFixed(2)}</h4>
      </div>
      <a href="#" className="add-to-cart" onClick={(e) => { e.preventDefault(); handleAddToCart(); }}>
        <i className="fa fa-shopping-cart"></i>
      </a>
      {showToast && <div className="toast show">تمت الإضافة إلى السلة</div>}
    </div>
  );
}

export function ProductList({ category = 'home' }) {
  const { addToCart } = useCart();
  const [products, setProducts] = useState(PRODUCTS[category] || PRODUCTS.home);

  useEffect(() => {
    const base = import.meta.env.VITE_API_BASE || '';
    if (!base) {
      // use local data
      setProducts(PRODUCTS[category] || PRODUCTS.home);
      return;
    }

    // fetch from backend API; expecting GET {base}/api/products
    (async () => {
      try {
        const res = await fetch(`${base.replace(/\/$/, '')}/api/products`);
        if (!res.ok) throw new Error('Failed to fetch products');
        const data = await res.json();
        // filter by category if products include category
        const list = (data || []).filter(p => (p.category || category) === category);
        setProducts(list.length ? list : (PRODUCTS[category] || PRODUCTS.home));
      } catch (err) {
        console.warn('Products fetch failed, using local data', err.message);
        setProducts(PRODUCTS[category] || PRODUCTS.home);
      }
    })();
  }, [category]);

  return (
    <section id="product1" className="section-p1">
      <h2>{category === 'home' ? 'New Arrivals' : category === 'women' ? 'Women Collection' : 'Men Collection'}</h2>
      <p>Summer Collection New Designs</p>
      <div className="pro-container">
        {products.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={(p) => addToCart(p)}
          />
        ))}
      </div>
    </section>
  );
}
