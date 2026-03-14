import { useEffect, useState } from "react";

const Clock = () => {
    const [time, setTime] = useState("");

    useEffect(() => {
        setInterval(() => {
            setTime(new Date().toLocaleTimeString());
        }, 1000);
    }, []);

    return (
        <>
            <h1 
            style={{
                color: 'green',
                backgroundColor: '#000',
                width: "150px",
                padding: "10px",
                borderRadius: "5 px"
            }}>
                {time}
            </h1>
        </>
    );
}

export default Clock;