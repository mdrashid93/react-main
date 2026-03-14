import styled from "styled-components"

function Style(){
    const Heading=styled.h1`
    color:red;
    border:1px solid black;
    border-radius:5px;
    marging:20px;
    padding:20px;

    `
    return(
<>
<h1>style components with react</h1>
 <Heading>hello!</Heading>
  <Heading>hello!1</Heading>
   <Heading>hello!2</Heading>
    <Heading>hello!3</Heading>

 


</>

    )
}
export default Style;