import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAdmin } from '../context/AdminContext';

export default function AdminLogin() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { adminLogin } = useAdmin();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (adminLogin(password)) {
      navigate('/admin/dashboard');
    } else {
      setError('كلمة المرور خاطئة');
      setPassword('');
    }
  };

  return (
    <main>
      <section id="page-header" style={{ backgroundImage: 'url("/img/banner/b1.jpg")', minHeight: '200px' }}>
        <h2>#Admin Login</h2>
      </section>

      <section className="section-p1" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <div style={{ 
          width: '100%', 
          maxWidth: '400px', 
          border: '1px solid #ddd', 
          padding: '40px', 
          borderRadius: '8px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>لوحة التحكم</h2>
          
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>كلمة المرور</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="أدخل كلمة المرور"
                style={{
                  width: '100%',
                  padding: '12px',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  fontSize: '16px',
                  boxSizing: 'border-box'
                }}
                required
              />
            </div>

            {error && (
              <div style={{ 
                color: 'red', 
                marginBottom: '15px', 
                padding: '10px', 
                backgroundColor: '#ffe0e0',
                borderRadius: '4px'
              }}>
                {error}
              </div>
            )}

            <button
              type="submit"
              className="normal"
              style={{
                width: '100%',
                padding: '12px',
                backgroundColor: '#14601b',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                fontSize: '16px',
                fontWeight: 'bold',
                cursor: 'pointer'
              }}
            >
              دخول
            </button>
          </form>

          <p style={{ textAlign: 'center', marginTop: '20px', fontSize: '12px', color: '#666' }}>
            كلمة المرور: ka291783
          </p>
        </div>
      </section>
    </main>
  );
}
