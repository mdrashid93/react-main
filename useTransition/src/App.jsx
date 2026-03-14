import { useState, useTransition } from "react";

 
function App(){

// const [pending,setPending]=useState(false);
// const handleButton=async()=>{
// setPending(true)
// await new Promise(res=>setTimeout(res,2000))
// setPending(false)
//   }

const [pending,startTransition]=useTransition();
const handleButton=()=>{
  startTransition(async()=>{
    await new Promise(res=>setTimeout(res,5000))
  })
}

  return(
<div>
  <h1>use transtion hook in react js</h1>
  {
    pending?
    <img style={{width:"80px"}} src="https://www.icegif.com/wp-content/uploads/2023/07/icegif-1260.gif" alt="" />:null
  }
<button disabled={pending} onClick={handleButton}>Click</button>


</div>
  );
 }
 export default App;