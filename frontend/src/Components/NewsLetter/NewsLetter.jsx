import React from 'react'
import './NewsLetter.css'

const NewsLetter = () => {
  return (
    <div className='newsletter'>
      <h1>GET EXLUSIVE OFFERS ON YOUR EMAIL</h1>
      <p>subscribe to our newletter and stay upadated</p>
      <div>
        <input type="email" placeholder="your email id"/>
        <button>Subscribe</button>
      </div>


    </div>
  )
}

export default NewsLetter
