
function Wrapper({children,color="pink"}){
    return(
        <div style={{color:color,border:"5px solid green",width:"300px",margin:"10px"}}>
            {children}
            <h1>
                
            </h1>
        </div>
    )
}
export default Wrapper;