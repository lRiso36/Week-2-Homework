import { useState } from "react";

/*
Requirements:
- Create an input field for a name
- Display: "Hello, [name]!"
- If input is empty, show: "Please enter your name"
- Limit input to 20 characters
*/

export default function NamePreview() {
  const [name, setName] = useState("");

  return <div>
    <input
      placeholder="name"
      type="text"
      value={name}
      maxLength={20}
      onChange = {((e) => setName(e.target.value))}
    />
  
    <p>
      {name 
      ? `Hello, ${name}!`
      : "Please enter your name"
      }
    </p>
  </div>;
}
