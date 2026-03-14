
function Loop(){
    const userData=[
{name:"md",
age:'20',
email:"md.ra@gmail.com",
id:1
},
{name:"md",
age:'22',
email:"md.rasss@gmail.com",
id:2
},
{name:"md3",
age:'12',
email:"md.rabbb@gmail.com",
id:3
},
{name:"md4",
age:'32',
email:"md.rakk@gmail.com",
id:4
}

]
    return(
<>
<h1>loops in react with map function</h1>
{/* <table border="1">
    <thead>
        <tr>
            <td>Id</td>
            <td>Name</td>
            <td>Email</td>
            <td>Age</td>
        </tr>
    </thead>
<tbody>
    {userData.map((user)=>(
         <tr key={user.id}>
            <td>{user.id}</td>
            <td>{user.name}</td>
            <td>{user.email}</td>
            <td>{user.age}</td>
        </tr>
        ))
    }
    
    </tbody>

</table>

<table border="1">
    <thead>
        <tr>
            <td>Id</td>
            <td>Name</td>
            <td>Email</td>
            <td>Age</td>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td>1</td>
            <td>md</td>
            <td>emaail.com</td>
            <td>22</td>
        </tr> 
    </tbody>
</table> */}

{
    userData.map((user)=>(
        <div key={user}>

            <Loopuser data={user}/>
        </div>
    ))
}




</>
    )
}
export default Loop;