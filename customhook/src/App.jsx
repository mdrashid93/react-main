import useToggle from "./useToggle"

 export default function App(){
  const [value,toggleValue]=useToggle(true);
  const [data,setData]=useToggle(true);
  return(
    <>
    <button onClick={toggleValue}>toggle heading</button>
    <button onClick={()=>toggleValue(false)}>hide heading</button>
    <button onClick={()=>toggleValue(true)}>show heading</button>
    {
       value?  <h1>custom hook in react</h1>:null
    }
    <hr />

    <button onClick={setData}>toggle heading</button>
    <button onClick={()=>setData(false)}>hide heading</button>
    <button onClick={()=>setData(true)}>show heading</button>
    {
       data?  <h1>second hook in react</h1>:null
    }


    </>
  )
 }