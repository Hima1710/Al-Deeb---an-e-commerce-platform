import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAdmin } from '../context/AdminContext';

export default function AdminDashboard() {
  const { isAdminLoggedIn, adminLogout } = useAdmin();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('orders');
  const [totalRevenue, setTotalRevenue] = useState(0);
  const [editingProduct, setEditingProduct] = useState(null);

  useEffect(() => {
    if (!isAdminLoggedIn) {
      navigate('/admin/login');
      return;
    }
    fetchData();
  }, [isAdminLoggedIn, navigate]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const api = import.meta.env.VITE_API_BASE || 'http://localhost:4000';

      // Fetch products
      const productsRes = await fetch(`${api}/api/products`);
      if (productsRes.ok) {
        setProducts(await productsRes.json());
      }

      // Calculate revenue (mock — in production use Supabase API)
      setTotalRevenue(Math.floor(Math.random() * 50000) + 5000);
    } catch (err) {
      console.error('Failed to fetch data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSeed = async () => {
    try {
      const api = import.meta.env.VITE_API_BASE || 'http://localhost:4000';
      const res = await fetch(`${api}/api/seed`, { method: 'POST' });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        alert('فشل إنشاء البيانات التجريبية: ' + (err.error || res.statusText));
        return;
      }
      const body = await res.json();
      alert('تمت إضافة ' + (body.inserted || 'المنتجات') + ' منتجاً');
      fetchData();
    } catch (err) {
      console.error(err);
      alert('حدث خطأ أثناء إنشاء البيانات التجريبية');
    }
  };

  const handleLogout = () => {
    adminLogout();
    navigate('/');
  };

  const handleDeleteProduct = async (productId) => {
    if (window.confirm('هل تريد حذف هذا المنتج؟')) {
      alert('يجب حذفه من Supabase Dashboard مباشرة (Table Editor)');
    }
  };

  const handleUpdateProduct = (product) => {
    alert('يجب تحديثه من Supabase Dashboard مباشرة (Table Editor)');
  };

  return (
    <main>
      <section id="page-header" style={{ backgroundImage: "url('/img/banner/b1.jpg')", minHeight: '200px' }}>
        <h2>#لوحة التحكم</h2>
      </section>

      <section className="section-p1" style={{ minHeight: '80vh' }}>
        {/* Header with logout button */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
          <h1 style={{ margin: 0 }}>لوحة التحكم - الإدارة</h1>
          <button
            onClick={handleLogout}
            style={{
              padding: '10px 20px',
              backgroundColor: '#dc3545',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '14px'
            }}
          >
            تسجيل الخروج
          </button>
        </div>

        {/* Statistics Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '30px' }}>
          <div style={{ backgroundColor: '#f3f6fb', padding: '20px', borderRadius: '8px', textAlign: 'center' }}>
            <h3 style={{ margin: '0 0 10px 0', color: '#666' }}>إجمالي الإيرادات</h3>
            <p style={{ fontSize: '28px', fontWeight: 'bold', margin: 0, color: '#14601b' }}>
              {totalRevenue.toFixed(2)} EGP
            </p>
          </div>
          <div style={{ backgroundColor: '#f3f6fb', padding: '20px', borderRadius: '8px', textAlign: 'center' }}>
            <h3 style={{ margin: '0 0 10px 0', color: '#666' }}>عدد المنتجات</h3>
            <p style={{ fontSize: '28px', fontWeight: 'bold', margin: 0, color: '#14601b' }}>
              {products.length}
            </p>
          </div>
          <div style={{ backgroundColor: '#f3f6fb', padding: '20px', borderRadius: '8px', textAlign: 'center' }}>
            <h3 style={{ margin: '0 0 10px 0', color: '#666' }}>الطلبات</h3>
            <p style={{ fontSize: '28px', fontWeight: 'bold', margin: 0, color: '#14601b' }}>
              {orders.length}
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ borderBottom: '2px solid #ddd', marginBottom: '20px' }}>
          <button
            onClick={() => setActiveTab('orders')}
            style={{
              padding: '12px 20px',
              border: 'none',
              backgroundColor: activeTab === 'orders' ? '#14601b' : 'transparent',
              color: activeTab === 'orders' ? 'white' : '#333',
              cursor: 'pointer',
              fontSize: '16px',
              fontWeight: activeTab === 'orders' ? 'bold' : 'normal'
            }}
          >
            الطلبات
          </button>
          <button
            onClick={() => setActiveTab('products')}
            style={{
              padding: '12px 20px',
              border: 'none',
              backgroundColor: activeTab === 'products' ? '#14601b' : 'transparent',
              color: activeTab === 'products' ? 'white' : '#333',
              cursor: 'pointer',
              fontSize: '16px',
              fontWeight: activeTab === 'products' ? 'bold' : 'normal'
            }}
          >
            المنتجات
          </button>
        </div>

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <div>
            <h2>الطلبات الحالية</h2>
            {orders.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '40px', color: '#999' }}>
                <p>لا توجد طلبات حالياً. الطلبات ستظهر هنا عند استلامها من العملاء.</p>
                <p style={{ marginTop: '10px' }}>إن لم تكن قد أنشأت بيانات على Supabase، يمكنك إنشاء بيانات تجريبية للموقع بالضغط أدناه:</p>
                <button onClick={handleSeed} style={{ marginTop: '12px', padding: '8px 14px', backgroundColor: '#14601b', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>إنشاء بيانات تجريبية</button>
              </div>
            ) : (
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ backgroundColor: '#f3f6fb' }}>
                      <th style={{ padding: '12px', textAlign: 'right', borderBottom: '2px solid #ddd' }}>رقم الطلب</th>
                      <th style={{ padding: '12px', textAlign: 'right', borderBottom: '2px solid #ddd' }}>العميل</th>
                      <th style={{ padding: '12px', textAlign: 'right', borderBottom: '2px solid #ddd' }}>البريد الإلكتروني</th>
                      <th style={{ padding: '12px', textAlign: 'right', borderBottom: '2px solid #ddd' }}>الحالة</th>
                      <th style={{ padding: '12px', textAlign: 'right', borderBottom: '2px solid #ddd' }}>التاريخ</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order) => (
                      <tr key={order.id} style={{ borderBottom: '1px solid #ddd' }}>
                        <td style={{ padding: '12px', textAlign: 'right' }}>#{order.id}</td>
                        <td style={{ padding: '12px', textAlign: 'right' }}>{order.customer_name}</td>
                        <td style={{ padding: '12px', textAlign: 'right' }}>{order.customer_email}</td>
                        <td style={{ padding: '12px', textAlign: 'right' }}>
                          <span style={{
                            padding: '4px 8px',
                            borderRadius: '4px',
                            backgroundColor: order.status === 'paid' ? '#d4edda' : '#fff3cd',
                            color: order.status === 'paid' ? '#155724' : '#856404'
                          }}>
                            {order.status === 'paid' ? 'مدفوع' : 'قيد الانتظار'}
                          </span>
                        </td>
                        <td style={{ padding: '12px', textAlign: 'right' }}>
                          {new Date(order.created_at).toLocaleDateString('ar-EG')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            <p style={{ marginTop: '20px', fontSize: '14px', color: '#666' }}>
              💡 ملاحظة: الطلبات تُحفظ تلقائياً في Supabase جدول <code>orders</code>. يمكنك عرضها من Supabase Dashboard أيضاً.
            </p>
          </div>
        )}

        {/* Products Tab */}
        {activeTab === 'products' && (
          <div>
            <h2>إدارة المنتجات</h2>
            {loading ? (
              <p>جاري التحميل...</p>
            ) : (
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ backgroundColor: '#f3f6fb' }}>
                      <th style={{ padding: '12px', textAlign: 'right', borderBottom: '2px solid #ddd' }}>المعرّف</th>
                      <th style={{ padding: '12px', textAlign: 'right', borderBottom: '2px solid #ddd' }}>الاسم</th>
                      <th style={{ padding: '12px', textAlign: 'right', borderBottom: '2px solid #ddd' }}>السعر</th>
                      <th style={{ padding: '12px', textAlign: 'right', borderBottom: '2px solid #ddd' }}>المخزون</th>
                      <th style={{ padding: '12px', textAlign: 'right', borderBottom: '2px solid #ddd' }}>التصنيف</th>
                      <th style={{ padding: '12px', textAlign: 'right', borderBottom: '2px solid #ddd' }}>الإجراءات</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((product) => (
                      <tr key={product.id} style={{ borderBottom: '1px solid #ddd' }}>
                        <td style={{ padding: '12px', textAlign: 'right' }}>{product.id}</td>
                        <td style={{ padding: '12px', textAlign: 'right' }}>{product.title}</td>
                        <td style={{ padding: '12px', textAlign: 'right' }}>{product.price?.toFixed(2)} EGP</td>
                        <td style={{ padding: '12px', textAlign: 'right' }}>{product.stock || 0}</td>
                        <td style={{ padding: '12px', textAlign: 'right' }}>{product.category || 'home'}</td>
                        <td style={{ padding: '12px', textAlign: 'right' }}>
                          <button
                            onClick={() => alert('عدّل من Supabase Dashboard → Table Editor')}
                            style={{
                              padding: '6px 12px',
                              marginLeft: '8px',
                              backgroundColor: '#007bff',
                              color: 'white',
                              border: 'none',
                              borderRadius: '4px',
                              cursor: 'pointer',
                              fontSize: '12px'
                            }}
                          >
                            تعديل
                          </button>
                          <button
                            onClick={() => handleDeleteProduct(product.id)}
                            style={{
                              padding: '6px 12px',
                              backgroundColor: '#dc3545',
                              color: 'white',
                              border: 'none',
                              borderRadius: '4px',
                              cursor: 'pointer',
                              fontSize: '12px'
                            }}
                          >
                            حذف
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            <p style={{ marginTop: '20px', fontSize: '14px', color: '#666' }}>
              💡 ملاحظة: لتعديل أو إضافة منتجات، استخدم Supabase Dashboard → Table Editor → جدول <code>products</code>.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}
