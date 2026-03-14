import { useEffect, useState } from "react";

function App() {

  const [counter, setCounter] = useState(0);
  const [data, setData] = useState(0);

  useEffect(() => {
    counterFunction();
  }, [counter]);

  useEffect(() => {
    callOnce();
  }, []);

  function counterFunction() {
    console.log("counterFunction", counter);
  }

  function callOnce() {
    console.log("callonce function called");
  }

  return (
    <div>
      <h1>useEffect Hook</h1>

      <h2>{counter}</h2>

      <button onClick={() => setCounter(counter + 1)}>
        count {counter}
      </button>

      <button onClick={() => setData(data + 1)}>
        data {data}
      </button>

    </div>
  );
}

export default App;