'use client'

import { useCart } from '@/components/CartProvider'
import { useState } from 'react'

export default function AddToCartBtn({ product }) {
  const { addItem } = useCart()
  const [added, setAdded] = useState(false)

  function handleAdd() {
    addItem({ id: product.id, name: product.name, price: product.price, image: product.image })
    setAdded(true)
    setTimeout(() => setAdded(false), 1800)
  }

  if (product.stock === 0) {
    return <button disabled className="btn-neon" style={{ opacity: 0.4, cursor: 'not-allowed', width: '100%', fontSize: '1.2rem', padding: '0.8rem' }}>SOLD OUT</button>
  }

  return (
    <button onClick={handleAdd} className={added ? 'btn-solid' : 'btn-neon'} style={{ width: '100%', fontSize: '1.2rem', padding: '0.8rem', transition: 'all 0.3s' }}>
      {added ? '✓ ADDED TO CART' : 'ADD TO CART'}
    </button>
  )
}
