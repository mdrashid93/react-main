import { useState } from "react"

export default function Object(){
const [data,setData]=useState({
    name:'mds',
    address:{
        city:'delhi',
        country:'india'}
})

const handleName=(val)=>{
    data.name=val
    setData({...data}) 
}

const handleCity=(city)=>{
data.address.city=city;
setData({...data,address:{...data.address,city }})
}
return(
<>
<h1>update objet </h1>
<h2>{name}</h2>
<input type="text" placeholder="updatename"
onChange={(event)=>handleName(event.target.value)} />
 
<input type="text" placeholder="update city"
onChange={(event)=>handleCity(event.target.value)} />

<h2>name:{data.name}</h2>
<h2>city:{data.address.city}</h2>
<h2>country:{data.address.country}</h2>
</>
    )
}