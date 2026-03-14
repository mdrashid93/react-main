import { useState } from "react";
import Adduser from "./AddUser";
import DisplayUser from "./DisplayUser";

 
function App(){
  const [user,setUser]=useState('')
  return(
<div>
<Adduser u={setUser}/>
<DisplayUser user={user}/>

</div>
  )
}
export default App;