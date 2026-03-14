function User({user}){
  return(
    <div>
        <hr />
      <h1>name:{user.name}</h1>
      <h1>Age:{user.age}</h1>
      <h1>phone:{user.phone}</h1>
    </div>
  )
}
export default User;