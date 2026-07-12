import { useState } from "react";
import "./App.css";

function App() {
  let [counter, setCounter] = useState(0);

  const modifyValue = (condition) => {
    if (counter >= 20 && condition == "+") {
      alert("Enter a lower value 20 is the max limit");
      return;
    }
    if (counter <= 0 && condition == "-") {
      alert("Enter a Higher value ");
      return;
    }

    if (condition == "+") setCounter(counter + 1);
    else if (condition == "-") setCounter(counter - 1);
  };

  return (
    <>
      <h1>React App with Counter</h1>
      <h2>Counter Value : {counter}</h2>
      <button onClick={() => modifyValue("+")}>Add the value</button>
      <button onClick={() => modifyValue("-")}>Decrease the value</button>
    </>
  );
}

export default App;
