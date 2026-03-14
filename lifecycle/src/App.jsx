
import { useState } from "react";
import Counter from "./Counter";

function App(){
  const[count,setCount]=useState(0);
  const [data,setData]=useState(0);
  const [display,setDisplay]=useState(true);

return(
<div>
 {display? <Counter count={count} data={data}></Counter>:null}
<button onClick={()=>setCount(count+1)}>{count}</button>
<button onClick={()=>setData(data+1)}>{data}</button>
<button onClick={()=>setDisplay(!display)}>hide/show</button>

</div>
  )
}
export default App;