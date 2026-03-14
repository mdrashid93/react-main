import { useState } from "react";
import Counter from "./Counter";

function App(){
  const[fruit,setFruit]=useState("Apple");
  const handleFruit=()=>{
    setFruit("kela")
  }

  const[display,setDisplay]=useState(true)
  return(
    <>
    <h1>state in react js</h1>
    <h1>{fruit}</h1>
    <button onClick={handleFruit}>change fruit name</button>
    <Counter/>

    <h1>toggle in js:</h1>
    <button onClick={()=>setDisplay(!display)}>Toggle</button>


    </>
  )
}
export default App;