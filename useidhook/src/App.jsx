 
 export default function App(){
  const user=useId();
  return(
    <div>
       <form action="">
<label htmlFor={user+"name"}>enter username</label>
<input id={user+"name"} type="text"  placeholder="entr name"/>
<br />
<label htmlFor={user+"password"}>password</label>
<input  id={user+"password"}type="text"  placeholder="password"/>
<br />
<label htmlFor={user+"skills"}>skills</label>
<input id={user+"skills"}type="text" placeholder="skills"/>
<br />
<input  id={user+"terms"} type="checkbox" placeholder="checkout" />
<label htmlFor={user+"terms"}>terms and conditions</label>
       </form>


    </div>
  )
 }