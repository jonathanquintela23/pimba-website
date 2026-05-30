import { stripe } from '@/lib/stripe'
import { prisma } from '@/lib/db'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

export async function POST(request) {
  try {
    const { items } = await request.json()

    if (!items || items.length === 0) {
      return Response.json({ error: 'Cart is empty' }, { status: 400 })
    }

    const lineItems = items.map(item => ({
      price_data: {
        currency: 'eur',
        product_data: {
          name: item.name,
          images: item.image ? [item.image.startsWith('http') ? item.image : `${SITE_URL}${item.image}`] : [],
        },
        unit_amount: Math.round(item.price * 100),
      },
      quantity: item.qty,
    }))

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: lineItems,
      mode: 'payment',
      success_url: `${SITE_URL}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${SITE_URL}/checkout/cancel`,
      billing_address_collection: 'required',
      shipping_address_collection: { allowed_countries: ['US', 'GB', 'DE', 'FR', 'ES', 'PT', 'IT', 'NL', 'BE', 'BR'] },
    })

    const total = items.reduce((s, i) => s + i.price * i.qty, 0)
    await prisma.order.create({
      data: {
        email: '',
        items: JSON.stringify(items),
        total,
        status: 'pending',
        stripeSessionId: session.id,
      }
    })

    return Response.json({ url: session.url })
  } catch (e) {
    console.error(e)
    return Response.json({ error: 'Failed to create checkout session. Make sure Stripe is configured.' }, { status: 500 })
  }
}
