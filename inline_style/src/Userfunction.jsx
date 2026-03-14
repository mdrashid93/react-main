
function User({displayName,name,name1}){
    return (
        <div>

            <button onClick={()=>displayName(name)}>displyname</button>
            <button onClick={()=>name1(name)}>disployname</button>
        </div>
    )
}
export default User;