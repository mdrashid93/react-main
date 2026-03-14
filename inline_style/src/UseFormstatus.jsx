import {useFormStatus } from 'react-dom'
function Form(){
const handleSubmit=async()=>{
await new Promise(res=>setTimeout(res,2000));
console.log("submit");
}

function CustomerForm(){
    const {pending}=useFormStatus();
    console.log(pending)

    return(
<div>
       
<input type="text" placeholder="enter name" />
<br />
<input type="password" placeholder="entr password" />
<br />
<button disabled={pending}>{pending?'Submitting... ':'submitted'}</button>


        
        </div>
    )
}
    return(
<div>
<h1>userFormStatus hook in react js</h1>
 <form action={handleSubmit}>
<CustomerForm/>
</form>
</div>
    )
}
export default Form;