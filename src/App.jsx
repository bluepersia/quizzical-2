import { useState } from "react";
import clsx from "clsx";
import Intro from "./components/Intro";
import Quiz from "./components/Quiz";

import "./App.css";

function App() {
  const [isGameActive, setIsGameActive] = useState(false);

  function startGame() {
    setIsGameActive(true);
  }

  return (
    <main className={clsx("main", !isGameActive && "intro")}>
      {isGameActive ? <Quiz /> : <Intro startGame={startGame} />}
    </main>
  );
}

export default App;
