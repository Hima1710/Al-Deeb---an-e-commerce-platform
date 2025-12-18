import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export const ProductList = ({ category }) => {
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const base = import.meta.env.VITE_API_BASE || 'http://localhost:4000';
        const response = await fetch(`${base}/api/products`);
        if (response.ok) {
          const data = await response.json();
          setAllProducts(data);
        } else {
          console.error('Failed to fetch products');
        }
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const products = allProducts.filter(product => product.category === category);

  if (loading) {
    return <div>Loading products...</div>;
  }

  return (
    <section id="product1" className="section-p1">
      <h2>Featured Products</h2>
      <p>Summer Collection New Modern Design</p>
      <div className="pro-container">
        {products.map(product => (
          <Link to={`/product/${product.id}`} className="pro-link" key={product.id}>
            <div className="pro">
              <img src={product.images} alt={product.title} />
              <div className="des">
                <span>{product.category}</span>
                <h5>{product.title}</h5>
                <div className="star">
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                </div>
                <h4>{product.price} EGP</h4>
              </div>
              <i className="fal fa-shopping-cart cart"></i>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};
