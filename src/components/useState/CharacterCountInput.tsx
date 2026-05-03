import { useState } from "react";

/*
Requirements:
- Create a textarea input
- Show character count
- Limit to 100 characters
- If limit exceeded:
  - Show warning or change style
  - Disable submit button
*/

export default function CharacterCounter() {
  const [message, setMessage] = useState("");
  const [submittedMessage, setSubmittedMessage] = useState("");

  let isTooLong = message.length > 100;

  function handleSubmit() {
    setSubmittedMessage(message);
    setMessage("");
  }

  return (
    <div>
      <textarea
      placeholder="Type here..."
      value={message}
      onChange={(e) => setMessage(e.target.value)}
      style={
        {color: isTooLong ? "red" : "white",}
      }
      />

      <button disabled={isTooLong} onClick={handleSubmit}>Submit</button>
      <p>{message.length} characters</p>

      <p>{isTooLong ? `WARNING: Message exceeded 100 characters` : ""}</p>
      <p>Submitted Message: {submittedMessage} </p>
    </div>
  );
}