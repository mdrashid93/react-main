import { useState } from "react";

function Skills() {
    const [skills, setSkills] = useState([]);

    const handleSkills = (event) => {
        const { value, checked } = event.target;

        if (checked) {
            setSkills((prev) => [...prev, value]);
        } else {
            setSkills((prev) => prev.filter((item) => item !== value));
        }
    };

    return (
        <>
            <h3>Select your skill</h3>

            <input onChange={handleSkills} type="checkbox" id="php" value="php" />
            <label htmlFor="php">php</label>
            <br />

            <input onChange={handleSkills} type="checkbox" id="js" value="js" />
            <label htmlFor="js">js</label>
            <br />

            <input onChange={handleSkills} type="checkbox" id="python" value="python" />
            <label htmlFor="python">python</label>
            <br />

            <input onChange={handleSkills} type="checkbox" id="java" value="java" />
            <label htmlFor="java">java</label>

            <h1>{skills.join(", ")}</h1>
        </>
    );
}

export default Skills;