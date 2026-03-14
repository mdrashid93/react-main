import { useState } from "react";
import College from "./College";
import { SubjectContext } from "./ContextData";


export default function App(){
  const [subject,setSubject]=useState('')
  return(
    <div style={{backgroundColor:'yellow',padding:10}}>
     
<SubjectContext.Provider value={subject}>
<select Value={subject} onChange={(event)=>setSubject(event.target.value)}>
  <option value="">select subject</option>
    <option value="math">mathss</option>
      <option value="dsa">dsa</option>
        <option value="java">java</option>
          <option value="python">python</option>
</select>
<button onClick={()=>setSubject('')}>clear</button>
<h1>context API</h1>
<College/>

      </SubjectContext.Provider>


    </div>
  )
}