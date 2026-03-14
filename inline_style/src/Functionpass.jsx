import User from "./Userfunction";

function Functionuser(){
    const displyaName=()=>{
        alert(name)
    }

const getUSer=()=>{
    alert("get user name")
}
    return(
<>

<h1>call parent component function from child components</h1>
<User displyaName={displyaName} name="md"/>
<User displyaName={displyaName} name="md" name1={getUSer} />


</>
    )
}
export default Functionuser;