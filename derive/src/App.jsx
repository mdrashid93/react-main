import { useState } from "react";

 
 function App(){

  const[users,setUsers]=useState([]);
  const [user,setUser]=useState('');
  const handleAddUsers=()=>{
    setUsers([...users,user])
  }
  const total=users.length
  const last=users[users.length-1]
  const unique=[...new Set(users)].length
console.log(users)
  return(
<div>
  <h2>total user:{total}</h2>
  <h2>last user:{last}</h2>
  <h2> unique total user:{unique}</h2>
<input type="text" onChange={(event)=>setUser(event.target.value)}placeholder="add new user" />
<button onClick={handleAddUsers}> add user</button>
{
users.map((item,index)=>(
  <h4 key={index}> {item}</h4>
))

}

</div>
  )
 }

 export default App;