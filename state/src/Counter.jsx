import { useState } from "react";

const Counter=()=>{
    const [count,setCount]=useState(0);
    const [rcount,setRcount]=useState(5);
    return(
        <div>
            <h1>counter:{count} </h1>
            <h1>reverse counter: {rcount }</h1>
            <button onClick={()=>setCount(count+1)}>update count</button>
            <button onClick={()=>setRcount(rcount-1)}>reverse count</button>
        </div>
    )
}
export default Counter;