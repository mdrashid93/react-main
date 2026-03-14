 

function App(){
const username="md";
const name="md_Ras"
let a=10;
let b=20;
let path="https://tse4.mm.bing.net/th/id/OIP.qaxLhCPqXbIQILM_bzKM3wHaE8?pid=Api&P=0&h=180"
const userObj={
  name:"md_rashid",
  email:"md.rasshid9@gmail.com",
  age:22,
  phone:9347066570
}
const userArray=["md","asif","md_Rashid","golu","molu"]
function call(){
  alert(" l love you kutta")
}

function fruit(){
  return "apple"
}
function sum(x,y){
  return (a+b)
}

function operation(a,b,op){
  if (op=="+"){
    return a+b;
  }else if(op=="-"){
    return a-b;
  }else{
    return a*b
  }
}
const fruits=(name)=>{
  alert(name)
}
  return(
  <>
  <h2>{a*b}</h2>
  <h1>hey..{username}</h1>
  <button onClick={()=>alert("i love you!")}>click me</button>
  <button onClick={call}>daliye</button>
  <h2>{fruit()}</h2>
  <h1>{sum(100,200)}</h1>
  <h1>{operation(50,10,"")}</h1>
  <h1>{userObj.email}</h1>
  <h1>{userArray[4]}</h1>
  <input type="text" value={name} />
  <img src={path} />
 {/* event and function call */}
    <button onClick={()=>fruits("apple")}>apple</button>
  </>   
  )
 }
 export default App;