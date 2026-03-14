import { useEffect, useState } from "react";

export default function App(){
  const [userData,setuserData]=useState([]);
useEffect(()=>{
  getuserData();
},[])

async  function getuserData(){
 const url="https://www.searchapi.io/api/v1/search";
 let response=await fetch(url);
  response = await response.json()
  
  setuserData(response.users)
  }

  return(
    <>
    <h1>fetch data from api</h1>
    <ul>
      <li>firstname</li>
      <li>lastname</li>
      <li>age</li>
      <li>id</li>
    </ul>
    {
    userData && userData.map((user)=>(
      <ul>
        <li>{user.firstname}</li>
         <li>{user.firstname}</li>
          <li>{user.id}</li>
           <li>{user.age}</li>
      </ul>
      
    ))
    }
    </>
  )
}