import { useState, useEffect } from "react";

/*
Requirements:
- Create a counter
- Log to console when component renders
- Try:
  - No dependency array
  - Empty array []
  - [count] dependency
- Observe differences
*/

export default function RenderLogger() {
  const [count, setCount] =  useState(0);
  function countAdd() {
    setCount(count + 1);
  }
  function countSubtract() {
    setCount(count - 1);
  }
  function countReset() {
    setCount(0);
  }

  useEffect(() => {
    console.log("Count changed: ", count);
  }, [count])

  return (
    <div>
      <button onClick={countAdd}>Add</button>
      <button onClick={countSubtract}>Subtract</button>
      <button onClick={countReset}>Reset</button>
      <h2>{count}</h2>
    </div>
  )
}
