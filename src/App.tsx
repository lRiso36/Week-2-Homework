// import { useState } from "react";

import "./App.css";
import Counter from "./components/useState/Counter";
import ContactForm from "./components/useState/SimpleForm";
import ThemeToggle from "./components/useState/ThemeToggle";
import NamePreview from "./components/useState/LiveNamePreview";
import CharacterCounter from "./components/useState/CharacterCountInput";
import TodoList from "./components/useState/TodoList";
import Timer from "./components/useEffect/Cleanup";
import RandomUser from "./components/useEffect/FetchData";
import FetchWithStates from "./components/useEffect/ImprovedFetch";
import RenderLogger from "./components/useEffect/RenderLogger";
import TitleUpdater from "./components/useEffect/SyncState";

function App() {

  // const [value, setValue] = useState();
  /**
   * 
   */



  return (
    <>
    <h2>USE STATE:</h2>
      <Counter />
      <ThemeToggle />
      <ContactForm />
      <NamePreview />
      <CharacterCounter />
      <TodoList />


    <h2>USE EFFECT:</h2>
      <Timer />
      <p>--------------------------------------</p>
      <RandomUser />
      <p>--------------------------------------</p>
      <FetchWithStates />
      <p>--------------------------------------</p>
      <RenderLogger />
      <p>--------------------------------------</p>
      <TitleUpdater />
    </>
  );
}

export default App;
