import React from 'react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

export default function Cart() {
  const { cart, removeFromCart, updateQty, getCartTotal } = useCart();

  return (
    <main>
      <section id="page-header">
        <h2>#cart</h2>
        <p>Add your coupon code & SAVE much!</p>
      </section>

      <section id="cart" className="section-p1">
        {cart.length === 0 ? (
          <h2>سلتك فارغة</h2>
        ) : (
          <table width="100%">
            <thead>
              <tr>
                <td>الصورة</td>
                <td>المنتج</td>
                <td>السعر</td>
                <td>الكمية</td>
                <td>الإجمالي</td>
                <td>إزالة</td>
              </tr>
            </thead>
            <tbody>
              {cart.map(item => (
                <tr key={item.id}>
                  <td><img src={item.img} alt={item.title} style={{ width: '50px', height: '50px' }} /></td>
                  <td>{item.title}</td>
                  <td>{item.price.toFixed(2)} EGP</td>
                  <td>
                    <input 
                      type="number" 
                      min="1" 
                      value={item.quantity} 
                      onChange={(e) => updateQty(item.id, parseInt(e.target.value))}
                      className="item-qty"
                    />
                  </td>
                  <td>{(item.price * item.quantity).toFixed(2)} EGP</td>
                  <td>
                    <button 
                      className="remove-item"
                      onClick={() => removeFromCart(item.id)}
                    >
                      ✕
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      {cart.length > 0 && (
        <section id="cart-add" className="section-p1">
          <div id="coupon">
            <h3>تطبيق قسيمة</h3>
            <div>
              <input type="text" placeholder="أدخل قسيمتك" />
              <button className="normal">تطبيق</button>
            </div>
          </div>

          <div id="subtotal">
            <h3>إجمالي السلة</h3>
            <table>
              <tr>
                <td>الإجمالي الفرعي</td>
                <td>{getCartTotal().toFixed(2)} EGP</td>
              </tr>
              <tr>
                <td>الشحن</td>
                <td>مجاني</td>
              </tr>
              <tr>
                <td><strong>الإجمالي</strong></td>
                <td><strong>{getCartTotal().toFixed(2)} EGP</strong></td>
              </tr>
            </table>
            <Link to="/checkout" className="normal" style={{ display: 'block', textAlign: 'center', padding: '15px 30px', backgroundColor: '#14601b', color: 'white', borderRadius: '10px', textDecoration: 'none', marginTop: '20px' }}>
              الشروع في الدفع
            </Link>
          </div>
        </section>
      )}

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
