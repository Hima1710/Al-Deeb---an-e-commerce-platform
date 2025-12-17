import { serve } from 'std/server'
import Stripe from 'stripe'
import { createClient } from '@supabase/supabase-js'

const STRIPE_KEY = Deno.env.get('STRIPE_SECRET_KEY') || ''
const STRIPE_WEBHOOK_SECRET = Deno.env.get('STRIPE_WEBHOOK_SECRET') || ''
const SUPABASE_URL = Deno.env.get('SUPABASE_URL') || ''
const SUPABASE_SERVICE_ROLE = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || ''

const stripe = new Stripe(STRIPE_KEY, { apiVersion: '2022-11-15' })
const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE)

serve(async (req) => {
  try {
    const buf = await req.arrayBuffer()
    const raw = new Uint8Array(buf)
    const sig = req.headers.get('stripe-signature') || ''
    if (!STRIPE_WEBHOOK_SECRET) return new Response('Webhook secret not configured', { status: 500 })
    let event
    try {
      event = stripe.webhooks.constructEvent(Buffer.from(raw).toString(), sig, STRIPE_WEBHOOK_SECRET)
    } catch (err: any) {
      console.error('Webhook signature verification failed.', err.message)
      return new Response(`Webhook Error: ${err.message}`, { status: 400 })
    }

    if (event.type === 'checkout.session.completed') {
      const session = event.data.object as any
      const orderId = session.metadata?.orderId
      if (orderId) {
        try {
          await supabase.from('orders').update({ status: 'paid', stripe_session_id: session.id }).eq('id', orderId)
          const { data: items } = await supabase.from('order_items').select('*').eq('order_id', orderId)
          if (items && items.length) {
            for (const it of items) {
              await supabase.rpc('decrement_product_stock', { pid: it.product_id, qty: it.qty }).catch(() => {})
            }
          }
        } catch (err) {
          console.error('Failed to update order after webhook', err)
        }
      }
    }

    return new Response(JSON.stringify({ received: true }), { status: 200 })
  } catch (err: any) {
    console.error(err)
    return new Response(JSON.stringify({ error: err.message || String(err) }), { status: 500 })
  }
})
