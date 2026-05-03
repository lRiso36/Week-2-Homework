import { useState, useEffect } from "react";

/*
Requirements:
- Create a counter
- Update the document title to:
  "Count: X"
- Update title whenever count changes
*/

export default function TitleUpdater() {
  const [counter, setCounter] = useState(0);

  useEffect(() => {
    console.log("effect ran", counter);
    document.title = `Count: ${counter}`;
  }, [counter])

  function countAdd() {
    setCounter(counter + 1);
  }
  function countSubtract() {
    setCounter(counter - 1);
  }
  function countReset() {
    setCounter(0);
  }

  return <div>
      <button onClick={countAdd}>Add</button>
      <button onClick={countSubtract}>Subtract</button>
      <button onClick={countReset}>Reset</button>
    {/* CODE HERE */}
    </div>;
}
