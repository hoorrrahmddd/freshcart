import React from 'react'
import CartScreen from '@/src/features/cart/screens/cart.screen'
import { getLoggedUserCart } from '@/src/features/cart/server/cart.action'
export default async function Cart() {
  const cart = await getLoggedUserCart()
  return <>
    <CartScreen info={cart.data} />
  </>
}
