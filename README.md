import Razorpay from 'razorpay';
import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabaseAdmin';

const FREE_SHIP_ABOVE = 999, SHIP_FEE = 79;

// Creates a Razorpay order. Prices are re-computed from the database so the
// client can never tamper with the amount.
export async function POST(req) {
  try {
    const { items } = await req.json();
    if (!Array.isArray(items) || items.length === 0)
      return NextResponse.json({ error: 'Cart is empty' }, { status: 400 });

    const ids = items.map((i) => i.product_id);
    const { data: products, error } = await supabaseAdmin
      .from('products').select('id, price, stock, is_active').in('id', ids);
    if (error) throw error;

    let subtotal = 0;
    for (const item of items) {
      const p = products.find((x) => x.id === item.product_id);
      if (!p || !p.is_active) return NextResponse.json({ error: 'A product in your cart is unavailable' }, { status: 400 });
      if (p.stock < item.qty) return NextResponse.json({ error: 'Insufficient stock for an item' }, { status: 400 });
      subtotal += Number(p.price) * item.qty;
    }
    const shipping = subtotal >= FREE_SHIP_ABOVE ? 0 : SHIP_FEE;
    const total = subtotal + shipping;

    const rzp = new Razorpay({
      key_id: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET
    });
    const order = await rzp.orders.create({
      amount: Math.round(total * 100), // paise
      currency: 'INR',
      receipt: `alpha_${Date.now()}`
    });
    return NextResponse.json({ id: order.id, amount: order.amount });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: 'Could not create payment order' }, { status: 500 });
  }
}
