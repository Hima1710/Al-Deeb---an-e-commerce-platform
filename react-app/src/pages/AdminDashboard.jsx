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
  const [showAddForm, setShowAddForm] = useState(false);
  const [newProduct, setNewProduct] = useState({ title: '', price: '', category: 'home', images: '', stock: 0 });
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [orderItems, setOrderItems] = useState([]);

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

      // Fetch orders
      const ordersRes = await fetch(`${api}/api/orders`);
      if (ordersRes.ok) {
        setOrders(await ordersRes.json());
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
      try {
        const api = import.meta.env.VITE_API_BASE || 'http://localhost:4000';
        const res = await fetch(`${api}/api/products/${productId}`, { method: 'DELETE' });
        if (res.ok) {
          alert('تم حذف المنتج');
          fetchData();
        } else {
          alert('فشل في حذف المنتج');
        }
      } catch (err) {
        alert('خطأ: ' + err.message);
      }
    }
  };

  const handleUpdateProduct = async (productId, updatedProduct) => {
    try {
      const api = import.meta.env.VITE_API_BASE || 'http://localhost:4000';
      const res = await fetch(`${api}/api/products/${productId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedProduct)
      });
      if (res.ok) {
        alert('تم تحديث المنتج');
        fetchData();
        setEditingProduct(null);
      } else {
        alert('فشل في تحديث المنتج');
      }
    } catch (err) {
      alert('خطأ: ' + err.message);
    }
  };

  const handleAddProduct = async () => {
    if (!newProduct.title || !newProduct.price) {
      alert('الاسم والسعر مطلوبان');
      return;
    }
    try {
      const api = import.meta.env.VITE_API_BASE || 'http://localhost:4000';
      const res = await fetch(`${api}/api/products`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newProduct)
      });
      if (res.ok) {
        alert('تم إضافة المنتج');
        setNewProduct({ title: '', price: '', category: 'home', images: '', stock: 0 });
        setShowAddForm(false);
        fetchData();
      } else {
        alert('فشل في إضافة المنتج');
      }
    } catch (err) {
      alert('خطأ: ' + err.message);
    }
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
          <button
            onClick={() => setActiveTab('analytics')}
            style={{
              padding: '12px 20px',
              border: 'none',
              backgroundColor: activeTab === 'analytics' ? '#14601b' : 'transparent',
              color: activeTab === 'analytics' ? 'white' : '#333',
              cursor: 'pointer',
              fontSize: '16px',
              fontWeight: activeTab === 'analytics' ? 'bold' : 'normal'
            }}
          >
            التحليلات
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
                      <th style={{ padding: '12px', textAlign: 'right', borderBottom: '2px solid #ddd' }}>الإجراءات</th>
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
                        <td style={{ padding: '12px', textAlign: 'right' }}>
                          <button
                            onClick={() => setSelectedOrder(order)}
                            style={{
                              padding: '6px 12px',
                              backgroundColor: '#007bff',
                              color: 'white',
                              border: 'none',
                              borderRadius: '4px',
                              cursor: 'pointer',
                              fontSize: '12px'
                            }}
                          >
                            عرض التفاصيل
                          </button>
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

        {/* Order Details Modal */}
        {selectedOrder && (
          <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.5)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 1000
          }}>
            <div style={{
              backgroundColor: 'white',
              padding: '30px',
              borderRadius: '8px',
              maxWidth: '600px',
              width: '90%',
              maxHeight: '80vh',
              overflowY: 'auto'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h2>تفاصيل الطلب #{selectedOrder.id}</h2>
                <button
                  onClick={() => setSelectedOrder(null)}
                  style={{
                    backgroundColor: '#dc3545',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    padding: '8px 12px',
                    cursor: 'pointer'
                  }}
                >
                  إغلاق
                </button>
              </div>

              <div style={{ marginBottom: '20px' }}>
                <h3>معلومات العميل</h3>
                <p><strong>الاسم:</strong> {selectedOrder.customer_name}</p>
                <p><strong>البريد الإلكتروني:</strong> {selectedOrder.customer_email}</p>
                <p><strong>الهاتف:</strong> {selectedOrder.customer_phone || 'غير محدد'}</p>
                <p><strong>العنوان:</strong> {selectedOrder.customer_address || 'غير محدد'}</p>
              </div>

              <div style={{ marginBottom: '20px' }}>
                <h3>معلومات الطلب</h3>
                <p><strong>التاريخ:</strong> {new Date(selectedOrder.created_at).toLocaleString('ar-EG')}</p>
                <p><strong>الحالة:</strong>
                  <span style={{
                    padding: '4px 8px',
                    borderRadius: '4px',
                    backgroundColor: selectedOrder.status === 'paid' ? '#d4edda' : '#fff3cd',
                    color: selectedOrder.status === 'paid' ? '#155724' : '#856404',
                    marginLeft: '10px'
                  }}>
                    {selectedOrder.status === 'paid' ? 'مدفوع' : 'قيد الانتظار'}
                  </span>
                </p>
                <p><strong>إجمالي المبلغ:</strong> {selectedOrder.total_amount?.toFixed(2) || 'غير محدد'} EGP</p>
              </div>

              <div>
                <h3>المنتجات المطلوبة</h3>
                {selectedOrder.items && selectedOrder.items.length > 0 ? (
                  <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                      <thead>
                        <tr style={{ backgroundColor: '#f3f6fb' }}>
                          <th style={{ padding: '8px', textAlign: 'right', borderBottom: '2px solid #ddd' }}>المنتج</th>
                          <th style={{ padding: '8px', textAlign: 'right', borderBottom: '2px solid #ddd' }}>الكمية</th>
                          <th style={{ padding: '8px', textAlign: 'right', borderBottom: '2px solid #ddd' }}>السعر</th>
                          <th style={{ padding: '8px', textAlign: 'right', borderBottom: '2px solid #ddd' }}>المجموع</th>
                        </tr>
                      </thead>
                      <tbody>
                        {selectedOrder.items.map((item, index) => (
                          <tr key={index} style={{ borderBottom: '1px solid #ddd' }}>
                            <td style={{ padding: '8px', textAlign: 'right' }}>{item.title}</td>
                            <td style={{ padding: '8px', textAlign: 'right' }}>{item.quantity}</td>
                            <td style={{ padding: '8px', textAlign: 'right' }}>{item.price?.toFixed(2)} EGP</td>
                            <td style={{ padding: '8px', textAlign: 'right' }}>{(item.price * item.quantity)?.toFixed(2)} EGP</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <p>لا توجد تفاصيل المنتجات المتاحة</p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Products Tab */}
        {activeTab === 'products' && (
          <div>
            <h2>إدارة المنتجات</h2>
            <button
              onClick={() => setShowAddForm(!showAddForm)}
              style={{
                padding: '10px 20px',
                backgroundColor: '#14601b',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                marginBottom: '20px'
              }}
            >
              {showAddForm ? 'إخفاء النموذج' : 'إضافة منتج جديد'}
            </button>
            {showAddForm && (
              <div style={{ backgroundColor: '#f3f6fb', padding: '20px', borderRadius: '8px', marginBottom: '20px' }}>
                <h3>إضافة منتج جديد</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '10px' }}>
                  <input
                    type="text"
                    placeholder="اسم المنتج"
                    value={newProduct.title}
                    onChange={(e) => setNewProduct({ ...newProduct, title: e.target.value })}
                    style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
                  />
                  <input
                    type="number"
                    placeholder="السعر"
                    value={newProduct.price}
                    onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                    style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
                  />
                  <select
                    value={newProduct.category}
                    onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                    style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
                  >
                    <option value="home">الرئيسية</option>
                    <option value="featured">مميز</option>
                    <option value="new">جديد</option>
                  </select>
                  <input
                    type="text"
                    placeholder="رابط الصورة"
                    value={newProduct.images}
                    onChange={(e) => setNewProduct({ ...newProduct, images: e.target.value })}
                    style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
                  />
                  <input
                    type="number"
                    placeholder="المخزون"
                    value={newProduct.stock}
                    onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })}
                    style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
                  />
                </div>
                <button
                  onClick={handleAddProduct}
                  style={{
                    padding: '10px 20px',
                    backgroundColor: '#14601b',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    marginTop: '10px'
                  }}
                >
                  إضافة المنتج
                </button>
              </div>
            )}
            {editingProduct && (
              <div style={{ backgroundColor: '#fff3cd', padding: '20px', borderRadius: '8px', marginBottom: '20px' }}>
                <h3>تعديل المنتج: {editingProduct.title}</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '10px' }}>
                  <input
                    type="text"
                    placeholder="اسم المنتج"
                    value={editingProduct.title}
                    onChange={(e) => setEditingProduct({ ...editingProduct, title: e.target.value })}
                    style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
                  />
                  <input
                    type="number"
                    placeholder="السعر"
                    value={editingProduct.price}
                    onChange={(e) => setEditingProduct({ ...editingProduct, price: e.target.value })}
                    style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
                  />
                  <select
                    value={editingProduct.category}
                    onChange={(e) => setEditingProduct({ ...editingProduct, category: e.target.value })}
                    style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
                  >
                    <option value="home">الرئيسية</option>
                    <option value="featured">مميز</option>
                    <option value="new">جديد</option>
                  </select>
                  <input
                    type="text"
                    placeholder="رابط الصورة"
                    value={editingProduct.images}
                    onChange={(e) => setEditingProduct({ ...editingProduct, images: e.target.value })}
                    style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
                  />
                  <input
                    type="number"
                    placeholder="المخزون"
                    value={editingProduct.stock}
                    onChange={(e) => setEditingProduct({ ...editingProduct, stock: e.target.value })}
                    style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
                  />
                </div>
                <div style={{ marginTop: '10px' }}>
                  <button
                    onClick={() => handleUpdateProduct(editingProduct.id, editingProduct)}
                    style={{
                      padding: '10px 20px',
                      backgroundColor: '#28a745',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      marginRight: '10px'
                    }}
                  >
                    حفظ التغييرات
                  </button>
                  <button
                    onClick={() => setEditingProduct(null)}
                    style={{
                      padding: '10px 20px',
                      backgroundColor: '#6c757d',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer'
                    }}
                  >
                    إلغاء
                  </button>
                </div>
              </div>
            )}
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
                            onClick={() => setEditingProduct(product)}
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
              💡 ملاحظة: يمكنك إضافة وحذف المنتجات من هنا، أو تعديلها من Supabase Dashboard → Table Editor → جدول <code>products</code>.
            </p>
          </div>
        )}

        {/* Analytics Tab */}
        {activeTab === 'analytics' && (
          <div>
            <h2>التحليلات والإحصائيات</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginBottom: '30px' }}>
              <div style={{ backgroundColor: '#f3f6fb', padding: '20px', borderRadius: '8px' }}>
                <h3 style={{ margin: '0 0 10px 0', color: '#666' }}>إجمالي الإيرادات</h3>
                <p style={{ fontSize: '32px', fontWeight: 'bold', margin: 0, color: '#14601b' }}>
                  {totalRevenue.toFixed(2)} EGP
                </p>
                <p style={{ fontSize: '14px', color: '#666', marginTop: '10px' }}>من {orders.length} طلب</p>
              </div>
              <div style={{ backgroundColor: '#f3f6fb', padding: '20px', borderRadius: '8px' }}>
                <h3 style={{ margin: '0 0 10px 0', color: '#666' }}>متوسط قيمة الطلب</h3>
                <p style={{ fontSize: '32px', fontWeight: 'bold', margin: 0, color: '#14601b' }}>
                  {orders.length > 0 ? (totalRevenue / orders.length).toFixed(2) : '0.00'} EGP
                </p>
                <p style={{ fontSize: '14px', color: '#666', marginTop: '10px' }}>لكل طلب</p>
              </div>
              <div style={{ backgroundColor: '#f3f6fb', padding: '20px', borderRadius: '8px' }}>
                <h3 style={{ margin: '0 0 10px 0', color: '#666' }}>المنتجات المنخفضة المخزون</h3>
                <p style={{ fontSize: '32px', fontWeight: 'bold', margin: 0, color: '#dc3545' }}>
                  {products.filter(p => (p.stock || 0) < 10).length}
                </p>
                <p style={{ fontSize: '14px', color: '#666', marginTop: '10px' }}>أقل من 10 قطع</p>
              </div>
              <div style={{ backgroundColor: '#f3f6fb', padding: '20px', borderRadius: '8px' }}>
                <h3 style={{ margin: '0 0 10px 0', color: '#666' }}>الطلبات المدفوعة</h3>
                <p style={{ fontSize: '32px', fontWeight: 'bold', margin: 0, color: '#28a745' }}>
                  {orders.filter(o => o.status === 'paid').length}
                </p>
                <p style={{ fontSize: '14px', color: '#666', marginTop: '10px' }}>من إجمالي {orders.length}</p>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '20px' }}>
              <div style={{ backgroundColor: '#f3f6fb', padding: '20px', borderRadius: '8px' }}>
                <h3>المنتجات الأكثر طلباً</h3>
                <p style={{ fontSize: '14px', color: '#666' }}>قريباً - سيتم عرض المنتجات الأكثر مبيعاً</p>
              </div>
              <div style={{ backgroundColor: '#f3f6fb', padding: '20px', borderRadius: '8px' }}>
                <h3>الإيرادات الشهرية</h3>
                <p style={{ fontSize: '14px', color: '#666' }}>قريباً - سيتم عرض الرسم البياني للإيرادات</p>
              </div>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
