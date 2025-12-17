const express = require('express');
const router = express.Router();
const Stripe = require('stripe');
const stripe = Stripe(process.env.STRIPE_SECRET_KEY);
const supabase = require('../supabaseClient');

// Stripe webhook endpoint
router.post('/', express.raw({ type: 'application/json' }), async (req, res) => {
  const sig = req.headers['stripe-signature'];
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!webhookSecret) {
    return res.status(500).send('Webhook secret not configured');
  }

  let event;
  try {
    event = stripe.webhooks.constructEvent(req.body, sig, webhookSecret);
  } catch (err) {
    console.error('Webhook signature verification failed.', err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Handle the event
  switch (event.type) {
    case 'checkout.session.completed':
      (async () => {
        const session = event.data.object;
        const orderId = session.metadata?.orderId;
        if (orderId) {
          try {
            await supabase.from('orders').update({ status: 'paid', stripe_session_id: session.id }).eq('id', orderId);

            // Optionally decrement stock for each order_item
            const { data: items } = await supabase.from('order_items').select('*').eq('order_id', orderId);
            if (items && items.length) {
              for (const it of items) {
                // decrement stock if product has stock column
                await supabase.rpc('decrement_product_stock', { pid: it.product_id, qty: it.qty }).catch(() => {});
              }
            }
          } catch (err) {
            console.error('Failed to update order after webhook', err.message);
          }
        }
      })();
      break;
    default:
      // console.log(`Unhandled event type ${event.type}`);
  }

  res.json({ received: true });
});

module.exports = router;
