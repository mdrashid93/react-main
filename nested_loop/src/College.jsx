import React from 'react'

const College = ({college}) => {
  return (
    <div style={{backgroundColor:"#ccc",
        padding:"20px",
        borderBottom:"2px solid #000",
        margin:"20px",
        borderRadius:"10px"

    }}>
          <h1>name:{college.name}</h1>
<ul>
  <li><h3>city:{college.city}</h3></li>
 <li> <h3>website:{college.website}</h3></li>
  <h3>students</h3>
  {college.student.map((student)=>(
    <ul>
        <li>name:{student.name}</li>
    </ul>
  ))}
    
  </ul>



    </div>
  )
}

export default College
