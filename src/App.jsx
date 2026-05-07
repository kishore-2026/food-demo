import React from 'react'
import './App.css'
import Child from './components/Child'
import pizza1 from './assets/OIP (2).jpg'
import pizza2 from './assets/OIP.jpg'
import Pizza3 from './assets/OIP (1).jpg'
import pizza4 from './assets/OIP (3).jpg'
import pizza5 from './assets/download.jpg'
import pizza6 from './assets/download (1).jpg'
const App = () => {
  const title1 = "cheese pizza";
  const title2 ="pepperoni pizza";
  const title3 ="veg pizza";
  const title4 ="crispy pizza";
  const title5 ="italian pizza";
  const title6 ="mexican pizza";
  const price1 =199;
  const price2=99;
  const price3=149;
  const price4=129;
  const price5=169;
  const price6=189;
  return (
    <div>
      <Child pizza1={pizza1} title1={title1} price1={price1} 
             pizza2={pizza2} title2={title2} price2={price2} 
             pizza3={Pizza3} title3={title3} price3={price3} 
             pizza4={pizza4} title4={title4} price4={price4}
             pizza5={pizza5} title5={title5} price5={price5}
             pizza6={pizza6} title6={title6} price6={price6}/>
    </div>
  )
}

export default App