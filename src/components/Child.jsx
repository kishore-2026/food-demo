import React from 'react'
import './Child.css'
const Child = (props) => {
  return (
    <div>
      <div className='searchbar'>
        <input type="text" placeholder='Search for pizza' className='search'/>
      </div>
    <div className = "main">
      
     <div>
      <img src ={props.pizza1} alt =""/>
      <h3>{props.title1}</h3>

      <h4>{props.price1}/-</h4>
      
      <button className = "button">Add to Cart</button>
      </div>
     <div>
      <img src ={props.pizza2} alt =""/>
      <h3>{props.title2}</h3>
      
      <h4>{props.price2}/-</h4>
      
      <button className="button">Add to Cart</button>
     </div>
    <div>
       <img src = {props.pizza3} alt =""/>
      <h3>{props.title3}</h3>
      
      <h4>{props.price3}/-</h4>
      
      <button className="button">Add to Cart</button>
     </div>
     <div>
        <img src = {props.pizza4} alt =""/>
        <h3>{props.title4}</h3>
        <h4>{props.price4}/-</h4>
        <button className="button">Add to Cart</button>
     </div>
     <div>
        <img src = {props.pizza5} alt =""/>
        <h3>{props.title5}</h3>
        <h4>{props.price5}/-</h4>
        <button className="button">Add to Cart</button>
     </div>
     <div>
        <img src = {props.pizza6} alt =""/>
        <h3>{props.title6}</h3>
        <h4>{props.price6}/-</h4>
        <button className="button">Add to Cart</button>
     </div>
    </div>
    </div>
  )
}

export default Child