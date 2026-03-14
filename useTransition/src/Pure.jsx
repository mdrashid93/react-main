
function Pure(){
    return(
<div>
<h1>pure components</h1>
<Cup  guest={1}/>
<Cup  guest={2}/>
<Cup  guest={3}/>
<Cup  guest={4}/>
</div>
    )
}


const Cup=({guest})=>{
    count=count+guest;
    return (<h2> we have {count} {count}</h2>
    )
}
export default Pure;