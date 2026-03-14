const Users=({data})=>{
    return(
        <div style={{
            border:"1px solid green",
            padding:"10px",
            margin:"10px",
            width:"400px",
            borderRadius:"10px"
        }}>
            <h2>Name:{data.name}</h2>
            <h3>Age: <span style={{color:'green'}}>{data.age}</span></h3>
            <h3>Email: <span style={{color:"pink"}}>{data.email}</span></h3>
        </div>
    )
}
export default Users;