import { useState } from "react";

function App(){
  // const[name,setName]=useState("md")
const[data,setData]=useState([
  'md','md_Rashid','asif'
])


const [dataDetails,setDataDetails]=useState([
  {name:'mmmmmm',age:'22' },
    {name:'mmmm',age:'21' },
      {name:'mmm',age:'20' },
        {name:'mm',age:'23' }
]) 


const handleUser=(name)=>{
  data[data.length-1]=name;
console.log(data);
  setData([...data])
}
const handleAge=(age)=>{
  dataDetails[dataDetails.length-1].age=age;
  console.log(dataDetails);
  setDataDetails([...dataDetails])
}

  return(
<>
<h1>updating arrya in state</h1>
 <input type="text" placeholder="enter last username"
 onChange={(e)=>handleUser(e.target.value )}
 />
{
  data.map((item)=>(
    <h3 key={index} > {item}</h3>
  ))
}
<hr />

<input type="text" placeholder="enter last user age"
 onChange={(e)=>handleAge(e.target.value )}
 />
{
  dataDetails.map((item,index)=>(
    <h4 key={index}>{item.name}{item.age}</h4>
  ))
}

</>
  )
}
export default App;