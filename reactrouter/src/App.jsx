import { Routes, Route } from "react-router";
import Home from "./Home";
import About from "./About";
import Navbar from "./Navbar";
import Login from "./Login";
import Pagenotfound from "./Pagenotfound";
import College from "./College";
import Student from "./Student";
import Details from "./Details";
import Department from "./Department"
function App() {
  return (
    <>
       <Routes>
       < Route element={<Navbar/>}/>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
       </Routes>
       
      <Routes>
        <Route path="/*" element={ <Pagenotfound/>} />
        {/* <Route path="/*" element={<Navigate to="/login"/>}/> */}
         <Route path="/college" element={<College />}>
          <Route  index element={<Student/>}/>
          <Route path="department" element={<Department/>}/>
          <Route path="details" element={<Details/>}/>
         </Route>
        </Routes>
    </>
  );
}

export default App;