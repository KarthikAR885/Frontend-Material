import Greeting from "./Greeting";
import React,{ useEffect, useState } from 'react';

export default function App() {
  const[name,setName] = useState("karthik");
  const[sports,setSports] = useState("Cricket");
  const[count, setCount] = useState(0);

  useEffect(()=>{
     setTimeout(()=>{
      setCount((count)=> count + 1)
     },1000)
  });
  return(
    <div>
      <Greeting name={name}/>
      <button onClick={()=> setName("kkkk")}>Click for name change</button>
      <h2>My fav Sports is {sports}</h2>
      <button onClick={()=> setSports("BasketBall")}>Click for change</button>
      <h2>Count is {count}</h2>
      <button onClick={()=> setCount(count + 1)}>Click</button>
      <h2>the time out count {count}</h2>
    </div>
  );
}