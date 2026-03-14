import { useRef } from "react";
function Useref(){
const inputRef=useRef(null);
const h1ref=useRef(null);
const inputHandler=()=>{
    console.log(inputRef);
    inputRef.current.focus();
    inputRef.current.style.color='green'
    inputRef.current.placeholder="enter password"
    inputRef.current.value='123'

}
const togglehanddler=()=>{
   if( input.current.style.display!='none'){
    inputRef.current.style.display='none'
   }else{
    inputRef.current.style.display='inline'
   }
}
const h1handler=()=>{
    h1ref.current.style.color='pink'
}
    return(
<>
<h1>useref</h1>
<button onClick={togglehanddler}>focus on input</button>
<input ref={inputRef} type="text" placeholder="enter name" />
<button onClick={inputHandler}>focus on input</button>

<h1 ref={h1ref}>i love you</h1>
<button onClick={h1handler}>handler</button>
</>
    )
}
export default Useref;