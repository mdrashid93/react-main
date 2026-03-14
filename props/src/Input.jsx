import { useState } from "react";

function Input(){
const [val,setValue]=useState("")

    return(<>
<h1>get input field value</h1>
<input type="text" value={val} onChange={(event)=>setValue(event.target.value)} placeholder="enter username" />
<h1>{val}</h1>
  <button onClick={()=>setValue("")}>clear value    </button>
  </>
    )
}
export default Input;