import React from 'react'
import './ProductDisplay.css'
import star_icon from '../Assets/star_icon.png';
import star_icondull from '../Assets/star_icondull.png';
import {ShopContext} from'../../Context/ShopContext';
import { useContext } from 'react'


const ProductDisplay = (props) => {
  const {product}=props;
  const{ addToCart}= useContext(ShopContext);
  return (
    <div className='ProductDisplay'>
      <div className="productdisplay-left">
        <div className="productdisplay-img-list">
          <img src={product.image} alt=""/>
          <img src={product.image} alt=""/>
          <img src={product.image} alt=""/>
          <img src={product.image} alt=""/>

        </div>
        <div className="productdisplay-img">
          <img className='productdisplay-main-img' src={product.image} alt=""/>
        </div>

      </div>
      <div className="productdisplay-right">
        <h1>{product.name}</h1>
        <div className="productdisplay-right-stars">
           <img src={star_icon} alt="" width="20" height="20"/>
           <img src={star_icon} alt="" width="20" height="20"/>
           <img src={star_icon} alt="" width="20" height="20"/>
           <img src={star_icon} alt="" width="20" height="20"/>
           <img src={star_icondull} alt="" width="20" height="20"/>
           <p>(122)</p>

        </div>
        <div className="productdisplay-right-prices">
          <div className="productdisplay-right-price-old">${product.old_price}</div>
          <div className="productdisplay-right-price-new">${product.new_price}</div>
        </div>
        <div className="productdisplay-right-description">
          this is very good product a light weight skddkd kdkf kdfjk flskfsk fsl fjkdfjie e
        </div>
        <div className="productdisplay-right-side">
          <h1>select size</h1>
          <div className="productdisplay-right-sizes">
            <div>S</div>
            <div>M</div>
            <div>L</div>
            <div>XL</div>
            <div>XXL</div>
          </div>
        </div>
        <button onClick={()=>{addToCart(product.id)}}>ADD TO CART</button>
        <p className='productdisplay-right-category'><span>Category :</span> women ,T-shirt , crop top</p>
        <p className='productdisplay-right-category'><span>Tag :</span> Modern ,Latest </p>

      </div>
    </div>
  )
}

export default ProductDisplay
