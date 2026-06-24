import React, { useContext } from 'react'

import './ProductDisplay.css';
import star from '../Assets/star.png'
import stardull from '../Assets/stardull.png'
import { ShopContext } from '../../Context/ShopContext';

const ProductDisplay = (props) => {
    const{product} = props
    const {addToCart} = useContext(ShopContext);
  return (
    <div className='productdisplay'>
    <div className='productdisplay-left'>
        <div className='productdisplay-img-list'>
        <img src={product.image}/>
         <img src={product.image}/>
          <img src={product.image}/>
           <img src={product.image}/>
        </div>
        <div className='productdisplay-img'>
            <img className='productdisplay-main-img' src= {product.image}/>
        </div>
    </div>
       <div className='productDisplay-right'>
        <h1>{product.name}</h1>
        <div className='productdisplay-right-stars'>
            <img src={star}/>
            <img src={star}/>
            <img src={star}/>
            <img src={star}/>
            <img src={stardull}/>
            <p>(122)</p>
        </div>
        <div className='productdisplay-right-price'>
        <div className='productdisplay-right-price-old'>${product.old_price}</div>
        <div className='productdisplay-right-price-new'>${product.new_price}</div>
       </div>
       <div className='productdisplay-right-discription'>
        Elevate your everyday look with our premium cotton T-shirt. Designed for all-day comfort, this tee features a soft, breathable fabric with a perfect modern fit. Whether you’re pairing it with jeans or layering it under a jacket, it’s a wardrobe essential that never goes out of style.
       </div>
      <div className='productdisplay-righht-size'>
        <h1>Select Size</h1>
        <div className='productdisplay-right-sizes'>
            <div>S</div>
            <div>M</div>
            <div>L</div>
            <div>XL</div>
            <div>XXL</div>
        </div>
      </div>
      <button onClick={()=>{addToCart(product.id)}}>ADD TO CART</button>
      <p className='productdisplay-right-category'><span>category :</span> {product.category}, T-shirt</p>
      <p className='productdisplay-right-category'><span>Tags :</span> Modern, Latest</p>
       </div>
    </div>
  )
}

export default ProductDisplay
