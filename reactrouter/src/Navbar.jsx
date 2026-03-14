import { Link } from "react-router";
import './header.css'
export default function Navbar () {
  return <>
  <div>
  <div className="header">
<div>
  <Link className="link" to={"/"}><h2>Logo</h2></Link>
</div>

<div>
<ul>
  <li>
      <Link className="link"to="/"><h2>Home</h2></Link>
  </li>

  <li>
      <Link className="link"to="/login"><h2>Login</h2></Link>
  </li>

  <li>
      <Link className="link"to="/about"><h2>About</h2></Link>
  </li>

  <li>
      <Link className="link"to="/college"><h2>college</h2></Link>
  </li>
</ul>
</div>
  </div>
   <Outlet/>
  </div>
  </>
}
 
  
   