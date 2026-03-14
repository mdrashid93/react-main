import { useState } from "react";

function Dropdown() {
    const [gender, setGender] = useState("male");
    const [city,setCity]=useState("delhi");
    return (
        <>
            <h1>Handle Radio and Dropdown</h1>

            <h4>Select Gender</h4>

            <input
                type="radio"
                name="gender"
                value="male"
                checked={gender === "male"}
                onChange={(event) => setGender(event.target.value)}
            />
            <label htmlFor="male">Male</label>

            <br />

            <input
                type="radio"
                name="gender"
                value="female"
                checked={gender === "female"}
                onChange={(event) => setGender(event.target.value)}
            />
            <label htmlFor="female">Female</label>

            <h2>Selected Gender: {gender}</h2>

<br />
<br />

<h4>select city</h4>
<select defaultValue={"delhi"}>
<option onChange={(event)=>setCity(event.target.value)} value="noida">noida</option>
<option onChange={(event)=>setCity(event.target.value)} value="gurgaon">gurgaon</option>
<option onChange={(event)=>setCity(event.target.value)} value="delhi">delhi</option>
<option  onChange={(event)=>setCity(event.target.value)} value="hyderabad">hyderabad</option>
</select>

<h2>selected city:{city}</h2>
        </>
    );
}

export default Dropdown;