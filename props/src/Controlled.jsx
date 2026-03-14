import { useState } from "react";
function Controlled(){
const [name,setName]=useState('');
const[password,setPassword]=useState('');
const[email,setEmail]=useState('');
    return(
<>
<h1>Controller Components</h1>
<input type="text" value={name}
onChange={(event)=>setName(event.target.value)} placeholder="name" />
<br />
<input type="password" value={password}
onChange={(event)=>setPassword(event.target.value)} placeholder="password"/>
<br />
<input type="text" value={email}
onChange={(event)=>setEmail(event.target.value)} placeholder="email" />
<br />
<button>submit</button>
<button onClick={()=>{setEmail(''); setName(''); setPassword('');}}>clear</button>

<h3>{name}</h3>
<h3>{password}</h3>
<h3>{password}</h3>
</>

    )
}
export default Controlled;