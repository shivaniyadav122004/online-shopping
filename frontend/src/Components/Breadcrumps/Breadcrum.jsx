import React from 'react'
import './Breadcrumps.css'
import breadcrum_arrow from '../Assets/breadcrum_arrow.png'
import ProductDisplay from '../ProductDisplay/ProductDisplay';

const Breadcrum = (props) => {
  const{product} =props;
  return (
    <div className='breadcrum-main'>
    <div className='breadcrum'>
      HOME<img src={breadcrum_arrow} alt="" width="30" height="30"/> SHOP <img src={breadcrum_arrow} alt="" width="30" height="30" />{product.category} <img src={breadcrum_arrow} alt="" width="30" height="30"/> {product.name}
     </div>
      <div>
         <ProductDisplay product={product}></ProductDisplay>
      </div>
     
    </div>
  )
}

export default Breadcrum
