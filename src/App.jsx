import React from 'react'
import './App.css'
import Child from './components/Child'
import pizza1 from './assets/OIP (2).jpg'
import pizza2 from './assets/OIP.jpg'
import Pizza3 from './assets/OIP (1).jpg'

const App = () => {
  const title1 = "cheese pizza";
  const title2 ="pepperoni pizza";
  const title3 ="veg pizza";
  const price1 =199;
  const price2=99;
  const price3=149;
  return (
    <div>
      <Child pizza1={pizza1} title1={title1} price1={price1} 
             pizza2={pizza2} title2={title2} price2={price2} 
             pizza3={Pizza3} title3={title3} price3={price3} />
    </div>
  )
}

export default App