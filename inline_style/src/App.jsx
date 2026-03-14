import { useState } from 'react';
import './App.css'
import In from './inlinestyle';
import Style from './Stylecomponents';
function App(){
  const [cardStyle,setCardStyle]=useState(
{
    border:"ipx solid #cccccc3b",
    width:"200px",
    boxShadow:"1px 2px 3px 0px #cccccc57",
    margin:"10px",
    display:"flex"
  }
  )
   
const [textColor,setTextColor]=useState('black')
const[grid,setGrid]=useState(true)
const updateTheme=(bgColor,textColor)=>{
 setCardStyle({...cardStyle,backgroundColor:bgColor})
 setTextColor(textColor)
}

  return(
    <>
<Style/>
    <In/>
  <h1 style={{color:'green'}}>inline style in react</h1>
  <button onClick={()=>updateTheme('gray','green')}>gray theme</button>
  <button onClick={()=>updateTheme('white','black')}>default</button>
<button onClick={()=>setGrid(!grid)}>Toggle Grid</button>
<div style={{display: grid?'flex':'block',flexWrap:'wrap'}}>
    <div style={cardStyle}>
      <img style={{width:'200px'}} src="https://th.bing.com/th/id/OIP.bjrpr9pf3le5TCfBi1wg9gHaHa?w=184&h=187&c=7&r=0&o=7&pid=1.7&rm=3" alt="" />
      <div style={{padding:'5px',color:textColor}}>
        <h4>md</h4>
        <p>software devloper</p>
      </div>
    </div>


   <div style={cardStyle}>
      <img style={{width:'200px'}} src="https://th.bing.com/th/id/OIP.bjrpr9pf3le5TCfBi1wg9gHaHa?w=184&h=187&c=7&r=0&o=7&pid=1.7&rm=3" alt="" />
      <div style={{padding:'5px',color:textColor}}>
        <h4>md</h4>
        <p>software devloper</p>
      </div>
    </div>

       <div style={cardStyle}>
      <img style={{width:'200px'}} src="https://th.bing.com/th/id/OIP.bjrpr9pf3le5TCfBi1wg9gHaHa?w=184&h=187&c=7&r=0&o=7&pid=1.7&rm=3" alt="" />
      <div style={{padding:'5px',color:textColor}}>
        <h4>md</h4>
        <p>software devloper</p>
      </div>
    </div>

       <div style={cardStyle}>
      <img style={{width:'200px'}} src="https://th.bing.com/th/id/OIP.bjrpr9pf3le5TCfBi1wg9gHaHa?w=184&h=187&c=7&r=0&o=7&pid=1.7&rm=3" alt="" />
      <div style={{padding:'5px',color:textColor}}>
        <h4>md</h4>
        <p>software devloper</p>
      </div>
    </div>

       <div style={cardStyle}>
      <img style={{width:'200px'}} src="https://th.bing.com/th/id/OIP.bjrpr9pf3le5TCfBi1wg9gHaHa?w=184&h=187&c=7&r=0&o=7&pid=1.7&rm=3" alt="" />
      <div style={{padding:'5px',color:textColor}}>
        <h4>md</h4>
        <p>software devloper</p>
      </div>
    </div>

       <div style={cardStyle}>
      <img style={{width:'200px'}} src="https://th.bing.com/th/id/OIP.bjrpr9pf3le5TCfBi1wg9gHaHa?w=184&h=187&c=7&r=0&o=7&pid=1.7&rm=3" alt="" />
      <div style={{padding:'5px',color:textColor}}>
        <h4>md</h4>
        <p>software devloper</p>
      </div>
    </div>

       <div style={cardStyle}>
      <img style={{width:'200px'}} src="https://th.bing.com/th/id/OIP.bjrpr9pf3le5TCfBi1wg9gHaHa?w=184&h=187&c=7&r=0&o=7&pid=1.7&rm=3" alt="" />
      <div style={{padding:'5px',color:textColor}}>
        <h4>md</h4>
        <p>software devloper</p>
      </div>
    </div>

    </div>
    </>
  )
}
export default App;