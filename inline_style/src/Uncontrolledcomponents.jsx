
function Uncontrolled(){

const userRef=userRef();
const passwordRef=userRef();

const handleForm=(event)=>{
event.preventDefault();
const user=document.querySelector("#user").value;
const password=document.querySelector("#password").value;
console.log(user,password);
}

const handleFormRef=(event)=>{
    event.preventDefault()
    const user=userRef.current.value
    const password=passwordRef.current.value
    console.log("handleFormRef",user,password);
}

return(
    <>
    <h1>uncontrolled component</h1>
    <form action="" method="post" onSubmit={handleForm}>
    <input type="text" id="user" placeholder="enter username" />
    <br /><br />
    <input type="password" id="password" placeholder="password" />
    <br /><br />
    <button>submit</button>
    </form>
    <hr />

    
     <h1>uncontrolled component with useRef</h1>
     <form action="" method="post" onSubmit={handleFormRef}>
    <input type="text" ref={userRef} id="userRef" placeholder="enter username" />
    <br /><br />
    <input type="password" ref={passwordRef} id="passwordRef" placeholder="password" />
    <br /><br />
    <button>submit with Ref</button>
    </form>

    </>
)
}
export default Uncontrolled;