import User from "./User";
import College from "./College";
import Wrapper from "./Wrapper";
import Input from "./Input";
import Controlled from "./Controlled";
import Skills from "./Checkbox";
import Dropdown from "./RadioDropdown";
import Loop from "./Loops";
import { useState } from "react";
import Clock from "./Clock";
function App(){
  let username="appleseb";
  let age=44;
  let email="md.r1@gmail.com"
const [color,setColor]=useState('red')
  let userObject={
    name:"rehankhan",age:22,email:"haha",phone:1239
  }

   let userObject1={
    name:"reh",age:20,email:"hahahha1",phone:12399999
  }

  let collegeNames=['IIT','UIT','MIT','IIT','AIIMS']
  return(
    <div>
      <h1>Props in React Js</h1>
      {/* <User name="md_rashid" age="29"/>
      <User name={username} age={age} email={email} /> */}
      <User user={userObject}/>
       <User user={userObject1}/>
       {/* <User colleges={collegeNames}/> */}
       <College name={collegeNames}/>

        {/* <Wrapper/> */}

        <Wrapper color="yellow">
          <h1>hi!</h1>
        </Wrapper>

        <Wrapper>
          <h1>hey dada</h1>
        </Wrapper>

        <Wrapper>
          <h1 style={{color:"red"}}>plese subscribe</h1>
        </Wrapper>

<Input/>
<Controlled/>
<Skills/>
<Dropdown/>
{/* <Loop/> */}


<Clock color={color}/>
<h1>digital clock</h1>
<select onChange={(event)=>setColor(event.target.value)}>
<option value={"red"}>Red</option>
<option value={"blue"}>Blue</option>
<option value={"green"}>Green</option>
<option value={"orange"}>Orange</option>

</select>



    </div>
  )
}
export default App;