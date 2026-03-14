import { useActionState } from "react"

export default function App(){

  const handleSubmit = async (previousData, formData) => {

    let name = formData.get('name');
    let password = formData.get('password');

    await new Promise(res => setTimeout(res,2000))

    console.log("handleSubmit called", name, password);

    if(name && password){
      return {message:"Data submitted", name, password}
    }else{
      return {error:"Failed to submit"}
    }
  }

  const [data, action, pending] = useActionState(handleSubmit, undefined)

  console.log(data);

  return(
    <div>
      <h1>useActionState hook</h1>

      <form action={action}>

        <input
          name="name"
          defaultValue={data?.name}
          type="text"
          placeholder="enter username"
        />

        <br/>

        <input
          name="password"
          defaultValue={data?.password}
          type="password"
          placeholder="enter password"
        />

        <br/>

        <button disabled={pending}>
          {pending ? "Submitting..." : "Submit Data"}
        </button>

      </form>

      <br/>

      {data?.error && (
        <span style={{color:'red'}}>{data.error}</span>
      )}

      {data?.message && (
        <span style={{color:'green'}}>{data.message}</span>
      )}

      <h3>Name: {data?.name}</h3>
      <h3>Password: {data?.password}</h3>

    </div>
  );
}