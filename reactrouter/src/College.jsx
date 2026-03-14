import { Link,NavLink,Outlet } from "react-router"
 
export default function College(){
  return(
   <div className="college"  style={{textAlign:'center'}}>
    <h1>College</h1>
    <h3><Link to="/">go back to home</Link></h3>
    <NavLink className="link" to="">Student</NavLink>
    <NavLink className="link" to="department">department</NavLink>
    <NavLink className="link" to="details">college details</NavLink>
    <Outlet/> 
    </div>
    
  )
}
 