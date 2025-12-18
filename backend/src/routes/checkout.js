const express = require('express');
const router = express.Router();
const supabase = require('../supabaseClient');
const Stripe = require('stripe');
const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

// POST /api/checkout
// Body: { items: [{ productId, qty }], customer: { name, email, address }, paymentMethod: 'credit-card' | 'cash' }
router.post('/', async (req, res) => {
  try {
    const { items, customer, paymentMethod } = req.body;
    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'Cart items required' });
    }

    // Fetch product details from Supabase
    const ids = items.map(i => i.productId);
    const { data: products, error: prodErr } = await supabase.from('products').select('*').in('id', ids);
    if (prodErr) return res.status(500).json({ error: prodErr.message });

    // Create order in Supabase
    const orderRecord = {
      customer_name: customer?.name || null,
      customer_email: customer?.email || null,
      customer_address: customer?.address || null,
      customer_phone: customer?.phone || null,
      payment_method: paymentMethod || 'credit-card',
      status: paymentMethod === 'cash' ? 'confirmed' : 'pending',
      created_at: new Date().toISOString(),
    };
    const { data: orderData, error: orderErr } = await supabase.from('orders').insert(orderRecord).select().limit(1).single();
    if (orderErr) return res.status(500).json({ error: orderErr.message });

    const orderId = orderData.id;

    // Insert order_items
    const itemsToInsert = items.map(it => {
      const p = products.find(x => String(x.id) === String(it.productId));
      return {
        order_id: orderId,
        product_id: p.id,
        qty: it.qty || 1,
        price: p.price,
        title: p.title,
      };
    });
    const { error: itemsErr } = await supabase.from('order_items').insert(itemsToInsert);
    if (itemsErr) console.warn('order_items insert warning', itemsErr.message);

    if (paymentMethod === 'cash') {
      // For cash on delivery, just confirm the order
      res.json({ success: true, orderId });
    } else {
      // Build line_items for Stripe
      const line_items = items.map(it => {
        const p = products.find(x => String(x.id) === String(it.productId));
        const unit_amount = Math.round((p.price || 0) * 100); // assume price in currency units
        return {
          price_data: {
            currency: 'egp',
            product_data: { name: p.title, images: p.images ? [p.images] : [] },
            unit_amount,
          },
          quantity: it.qty || 1,
        };
      });

      // Create Stripe Checkout Session
      const session = await stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        mode: 'payment',
        line_items,
        success_url: `http://localhost:5173/?checkout=success&session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `http://localhost:5173/?checkout=cancelled`,
        metadata: { orderId: String(orderId) },
      });

      res.json({ url: session.url });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
