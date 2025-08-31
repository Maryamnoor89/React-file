import React, { useState } from 'react'
import './Hero.css'

function Hero() {
  const [a, seta] = useState(10)
  let btn = ()=>{
    console.log("Clicked")
    seta(a-1)
  }
  //You can add arrow function direct ib onClick without making function
  return (
  <>
    <div className="hero-container">
      <button id='btn_one' onClick={btn}>Read me</button>  
      <h1>Counter: {a}</h1>
    </div>
  </>
  )
}

export default Hero
