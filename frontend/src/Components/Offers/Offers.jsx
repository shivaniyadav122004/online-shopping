import React from 'react'
import './Offers.css'
import Offer_girl from '../Assets/Offer_girl.png'

const Offers = () => {
  return (
    <div className='offers'>
      <div className='offers-left'>
        <h1>EXClUSIVE</h1>
        <h1>Offer for You</h1>
        <p>Only on best seller products</p>
        <button>CHECK NOW</button>
      </div>
      <div className="offers-right">
        <img src={Offer_girl} alt="" />

      </div>

    </div>
  )
}

export default Offers
