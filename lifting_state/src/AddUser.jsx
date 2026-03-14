
function Adduser({u}){
    
    return(<>
<h1>Add user</h1>

 <input onChange={(event)=>u(event.target.value)} type="text" placeholder="enter username" />
 <hr />
</>
    )
}
export default Adduser;