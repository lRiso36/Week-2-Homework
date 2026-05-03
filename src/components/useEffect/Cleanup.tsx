import { useState, useEffect } from "react";

/*
Requirements:
- Create a timer that increments every second
- Display the count
- Add a button to stop the timer
- Use cleanup to clear interval
*/

export default function Timer() {
  const [second, setSeconds] = useState(0);
  const [startTimer, setStartTimer] = useState(false)

  //start counting if startTimer is true, clear interval when its done
  useEffect(() => {
    let interval: number;
    if(startTimer) {
      interval = setInterval(() => {
      setSeconds(prev => prev + 1);
      }, 1000);
    } 

    return (() => {
      clearInterval(interval);
    })
  }, [startTimer])

  //toggle timer
  function toggleTimer() {
    startTimer === true ? setStartTimer(false) : setStartTimer(true);
  }

  //reset timer
  function resetTimer() {
    setSeconds(0);
  }

  //return
  return <div>
    
    <button onClick={toggleTimer}>{startTimer ? "Stop" : "Start"}</button>
    <p>{second}</p>
    <button onClick={resetTimer}>Reset</button>
  
  </div>;
}
