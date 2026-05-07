import React from 'react'
import './Child.css'
const Child = (props) => {
  return (
    
    <div className = "main">
     <div className = "card">
      <img src ={props.pizza1} alt =""/>
      <h3>{props.title1}</h3>

      <h4>{props.price1}/-</h4>
      
      <button className = "button">Order Now</button>
      </div>
     <div>
      <img src ={props.pizza2} alt =""/>
      <h3>{props.title2}</h3>
      
      <h4>{props.price2}/-</h4>
      
      <button className="button">Order Now</button>
     </div>
    <div>
       <img src = {props.pizza3} alt =""/>
      <h3>{props.title3}</h3>
      
      <h4>{props.price3}/-</h4>
      
      <button className="button">Order Now</button>
     </div>
     
    </div>
    
  )
}

export default Child