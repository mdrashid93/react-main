import College from "./College";
function App(){

const collegeData=[{
  name:"iit mumbai",
  city:"delhi",
  website:"www.com",
  student:[
    {name:"md",
      age:24,
      email:"md.rass@gmail.com"
    },
    {name:"md",
      age:21,
      email:"md.rass@gmail.com"
    },
    {name:"md",
      age:23,
      email:"md.rass@gmail.com"
    },
  ]
},



{
  name:"iit delhi",
  city:"del",
  website:"www.com",
  student:[
    {name:"md",
      age:92,
      email:"md.rass@gmail.com"
    },
    {name:"md",
      age:20,
      email:"md.rass@gmail.com"
    },
    {name:"md",
      age:32,
      email:"md.rass@gmail.com"
    },
  ]
},



{
  name:"iit mumbai",
  city:"mumbai",
  website:"www.com",
  student:[
    {name:"md",
      age:2,
      email:"md.rass@gmail.com"
    },
    {name:"md",
      age:202,
      email:"md.rass@gmail.com"
    },
    {name:"md",
      age:222,
      email:"md.rass@gmail.com"
    },
  ]
}

]

  return(
    <div>
    {collegeData.map((college,index)=>(
    <div key={index}>
  
<College college={college}/>

    </div>
    
   ) )}



    </div>
  )
}
export default App;