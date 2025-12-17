import { serve } from 'std/server'
import Stripe from 'stripe'
import { createClient } from '@supabase/supabase-js'

const STRIPE_KEY = Deno.env.get('STRIPE_SECRET_KEY') || ''
const SUPABASE_URL = Deno.env.get('SUPABASE_URL') || ''
const SUPABASE_SERVICE_ROLE = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || ''

if (!STRIPE_KEY || !SUPABASE_URL || !SUPABASE_SERVICE_ROLE) {
  console.error('Missing env variables for checkout function')
}

const stripe = new Stripe(STRIPE_KEY, { apiVersion: '2022-11-15' })
const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE)

serve(async (req) => {
  try {
    if (req.method !== 'POST') return new Response('Method Not Allowed', { status: 405 })
    const body = await req.json()
    const { items, customer } = body
    if (!items || !Array.isArray(items) || items.length === 0) {
      return new Response(JSON.stringify({ error: 'Cart items required' }), { status: 400 })
    }

    const ids = items.map((i: any) => i.productId)
    const { data: products, error: prodErr } = await supabase.from('products').select('*').in('id', ids)
    if (prodErr) return new Response(JSON.stringify({ error: prodErr.message }), { status: 500 })

    const line_items = items.map((it: any) => {
      const p = products.find((x: any) => String(x.id) === String(it.productId))
      const unit_amount = Math.round((p.price || 0) * 100)
      return {
        price_data: {
          currency: 'egp',
          product_data: { name: p.title, images: p.images ? [p.images] : [] },
          unit_amount,
        },
        quantity: it.qty || 1,
      }
    })

    // Create order record
    const orderRecord: any = {
      customer_name: customer?.name || null,
      customer_email: customer?.email || null,
      customer_address: customer?.address || null,
      status: 'pending',
    }
    const { data: orderData, error: orderErr } = await supabase.from('orders').insert(orderRecord).select().limit(1).single()
    if (orderErr) return new Response(JSON.stringify({ error: orderErr.message }), { status: 500 })
    const orderId = orderData.id

    const itemsToInsert = items.map((it: any) => {
      const p = products.find((x: any) => String(x.id) === String(it.productId))
      return {
        order_id: orderId,
        product_id: p.id,
        qty: it.qty || 1,
        price: p.price,
        title: p.title,
      }
    })
    await supabase.from('order_items').insert(itemsToInsert).catch(() => {})

    const protocol = 'https'
    const host = Deno.env.get('HOST') || Deno.env.get('SUPABASE_URL') || ''
    const success_url = `${protocol}://${host}/?checkout=success&session_id={CHECKOUT_SESSION_ID}`
    const cancel_url = `${protocol}://${host}/?checkout=cancelled`

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'payment',
      line_items,
      success_url,
      cancel_url,
      metadata: { orderId: String(orderId) },
    })

    return new Response(JSON.stringify({ url: session.url }), { status: 200 })
  } catch (err: any) {
    console.error(err)
    return new Response(JSON.stringify({ error: err.message || String(err) }), { status: 500 })
  }
})
