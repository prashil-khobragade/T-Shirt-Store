import React, { useContext } from 'react'
import { useParams } from 'react-router-dom'
import Breadcrums from '../src/components/breadcrums/Breadcrums';
import { ShopContext } from '../src/Context/ShopContext';
import ProductDisplay from '../src/components/ProductDisplay/ProductDisplay';
import DiscriptionBox from '../src/components/DiscriptionBox/DiscriptionBox';
import RelatedProducts from '../src/components/RelatedProducts/RelatedProducts';

const Product = () => {
  const {all_products} = useContext(ShopContext)
  const {productId} = useParams();
  const product = all_products.find((e)=> e.id ===Number(productId))
  return (
    <div>
      <Breadcrums product={product}/>
      <ProductDisplay product={product}/>
      <DiscriptionBox/>
      {/* <RelatedProducts/> */}
    </div>
  )
}

export default Product
