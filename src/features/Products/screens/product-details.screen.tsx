import React from 'react'
import { getProductById } from '../server/product.action'
import ProductInfo from '../companents/ProductDetails/ProductInfo'

export default async function productDetailsScreen({ productId }: { productId: string }) {
  // Destructure 'data' from the response, which contains the product object
  const { data } = await getProductById({ id: productId })
  
  return (
    <>
      {/* Pass the 'data' as the 'product' prop */}
      <ProductInfo product={data} />
    </>
  )
}
