import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

export default function Checkout() {
  const { cart, getCartTotal } = useCart();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    country: 'Egypt',
    paymentMethod: 'credit-card'
  });
  const [orderPlaced, setOrderPlaced] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const paymentMethod = formData.paymentMethod;

    const items = cart.map(i => ({ productId: i.id, qty: i.quantity }));
    const customer = {
      name: `${formData.firstName} ${formData.lastName}`,
      email: formData.email,
      address: `${formData.address}, ${formData.city}, ${formData.postalCode}, ${formData.country}`,
      phone: formData.phone,
    };

    if (paymentMethod === 'credit-card') {
      try {
        const base = import.meta.env.VITE_API_BASE || '';
        if (!base) {
          alert('Backend not configured (VITE_API_BASE).');
          return;
        }

        // Try both /api/checkout (Express) and /checkout (Edge Function)
        const endpoints = [
          `${base.replace(/\/$/, '')}/api/checkout`,
          `${base.replace(/\/$/, '')}/checkout`,
        ];
        let resp = null;
        for (const url of endpoints) {
          try {
            resp = await fetch(url, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ items, customer })
            });
            if (resp.ok) break;
          } catch (err) {
            // continue to next
          }
        }

        if (!resp) throw new Error('Failed to reach backend checkout endpoint');
        const data = await resp.json();
        if (data?.url) {
          // redirect to Stripe Checkout
          window.location.href = data.url;
        } else {
          throw new Error(data?.error || 'No checkout url returned');
        }
      } catch (err) {
        console.error('Checkout failed', err);
        alert('فشل في إنشاء جلسة الدفع: ' + (err.message || err));
      }
    } else {
      // Cash on delivery: save order to database
      try {
        const base = import.meta.env.VITE_API_BASE || 'http://localhost:4000';
        const resp = await fetch(`${base.replace(/\/$/, '')}/api/checkout`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ items, customer, paymentMethod })
        });
        if (resp.ok) {
          setOrderPlaced(true);
          setTimeout(() => {
            navigate('/');
          }, 3000);
        } else {
          alert('فشل في حفظ الطلب');
        }
      } catch (err) {
        alert('خطأ: ' + err.message);
      }
    }
  };

  if (cart.length === 0) {
    return (
      <main>
        <section id="page-header">
          <h2>#checkout</h2>
          <p>Your cart is empty</p>
        </section>
        <section className="section-p1">
          <h2>لا توجد منتجات في السلة</h2>
          <button className="normal" onClick={() => navigate('/')}>العودة للمتجر</button>
        </section>
      </main>
    );
  }

  if (orderPlaced) {
    return (
      <main>
        <section id="page-header">
          <h2>#شكراً</h2>
          <p>تم استقبال طلبك بنجاح</p>
        </section>
        <section className="section-p1" style={{ textAlign: 'center' }}>
          <h2>✓ تم تأكيد الطلب</h2>
          <p>شكراً لك! سيتم توصيل طلبك خلال 3-5 أيام عمل</p>
          <p>رقم الطلب: <strong>#2025-{Math.floor(Math.random() * 100000)}</strong></p>
          <p>سيتم إعادة توجيهك إلى الصفحة الرئيسية...</p>
        </section>
      </main>
    );
  }

  return (
    <main>
      <section id="page-header">
        <h2>#checkout</h2>
        <p>Complete your purchase</p>
      </section>

      <section id="checkout" className="section-p1">
        <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
          {/* Checkout Form */}
          <div style={{ flex: 1, minWidth: '300px' }}>
            <h2>معلومات التوصيل</h2>
            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: '15px' }}>
                <input
                  type="text"
                  name="firstName"
                  placeholder="الاسم الأول"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  required
                  style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}
                />
              </div>
              <div style={{ marginBottom: '15px' }}>
                <input
                  type="text"
                  name="lastName"
                  placeholder="الاسم الأخير"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  required
                  style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}
                />
              </div>
              <div style={{ marginBottom: '15px' }}>
                <input
                  type="email"
                  name="email"
                  placeholder="البريد الإلكتروني"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}
                />
              </div>
              <div style={{ marginBottom: '15px' }}>
                <input
                  type="tel"
                  name="phone"
                  placeholder="رقم الهاتف"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}
                />
              </div>
              <div style={{ marginBottom: '15px' }}>
                <input
                  type="text"
                  name="address"
                  placeholder="العنوان"
                  value={formData.address}
                  onChange={handleInputChange}
                  required
                  style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}
                />
              </div>
              <div style={{ marginBottom: '15px' }}>
                <input
                  type="text"
                  name="city"
                  placeholder="المدينة"
                  value={formData.city}
                  onChange={handleInputChange}
                  required
                  style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}
                />
              </div>
              <div style={{ marginBottom: '15px' }}>
                <input
                  type="text"
                  name="postalCode"
                  placeholder="الرمز البريدي"
                  value={formData.postalCode}
                  onChange={handleInputChange}
                  required
                  style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}
                />
              </div>
              <div style={{ marginBottom: '15px' }}>
                <select
                  name="country"
                  value={formData.country}
                  onChange={handleInputChange}
                  style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}
                >
                  <option value="Egypt">مصر</option>
                  <option value="Saudi Arabia">السعودية</option>
                  <option value="UAE">الإمارات</option>
                  <option value="Kuwait">الكويت</option>
                </select>
              </div>

              <h3 style={{ marginTop: '30px', marginBottom: '15px' }}>طريقة الدفع</h3>
              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="credit-card"
                    checked={formData.paymentMethod === 'credit-card'}
                    onChange={handleInputChange}
                  />
                  بطاقة ائتمان
                </label>
              </div>
              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cash"
                    checked={formData.paymentMethod === 'cash'}
                    onChange={handleInputChange}
                  />
                  الدفع عند الاستلام
                </label>
              </div>

              {formData.paymentMethod === 'credit-card' && (
                <div style={{ padding: '20px', backgroundColor: '#f3f6fb', borderRadius: '8px', marginTop: '20px' }}>
                  <h4 style={{ marginBottom: '15px' }}>تفاصيل البطاقة</h4>
                  <div style={{ marginBottom: '15px' }}>
                    <input
                      type="text"
                      placeholder="رقم البطاقة"
                      maxLength="16"
                      pattern="[0-9]{16}"
                      style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}
                    />
                  </div>
                  <div style={{ display: 'flex', gap: '15px' }}>
                    <input
                      type="text"
                      placeholder="MM/YY"
                      maxLength="5"
                      style={{ flex: 1, padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}
                    />
                    <input
                      type="text"
                      placeholder="CVV"
                      maxLength="3"
                      pattern="[0-9]{3}"
                      style={{ flex: 1, padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}
                    />
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="normal"
                style={{
                  width: '100%',
                  marginTop: '30px',
                  backgroundColor: '#14601b',
                  color: 'white',
                  padding: '15px',
                  fontSize: '16px',
                  fontWeight: 'bold'
                }}
              >
                إتمام الطلب ({getCartTotal().toFixed(2)} EGP)
              </button>
            </form>
          </div>

          {/* Order Summary */}
          <div style={{ width: '300px' }}>
            <div style={{ border: '1px solid #e3e6f3', borderRadius: '8px', padding: '20px' }}>
              <h3 style={{ marginBottom: '20px' }}>ملخص الطلب</h3>

              <div style={{ borderBottom: '1px solid #e3e6f3', paddingBottom: '15px', marginBottom: '15px' }}>
                {cart.map(item => (
                  <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', fontSize: '14px' }}>
                    <span>{item.title} x {item.quantity}</span>
                    <span>{(item.price * item.quantity).toFixed(2)} EGP</span>
                  </div>
                ))}
              </div>

              <div style={{ marginBottom: '10px', display: 'flex', justifyContent: 'space-between' }}>
                <span>السعر الفرعي:</span>
                <span>{getCartTotal().toFixed(2)} EGP</span>
              </div>
              <div style={{ marginBottom: '10px', display: 'flex', justifyContent: 'space-between' }}>
                <span>الشحن:</span>
                <span>مجاني</span>
              </div>
              <div style={{ marginBottom: '10px', display: 'flex', justifyContent: 'space-between' }}>
                <span>الضريبة:</span>
                <span>0 EGP</span>
              </div>

              <div style={{ borderTop: '2px solid #14601b', paddingTop: '15px', display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '18px' }}>
                <span>الإجمالي:</span>
                <span>{getCartTotal().toFixed(2)} EGP</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="newsletter" className="section-p1 section-m1">
        <div className="newstext">
          <h4>اشترك في النشرة الإخبارية</h4>
          <p>احصل على تحديثات البريد الإلكتروني حول أحدث متجرنا و <span>عروض خاصة.</span></p>
        </div>
        <div className="form">
          <input type="text" placeholder="عنوان بريدك الإلكتروني" />
          <button className="normal">اشترك</button>
        </div>
      </section>
    </main>
  );
}
