import React, { useState } from "react";
import StartScreen from "./components/StartScreen";
import Quiz from "./components/Quiz";

function App() {

  const [screen, setScreen] = useState("start");

  const next = () => {
    setScreen("quiz");
  };

  return (
    <div>

      {screen === "start" && <StartScreen next={next} />}

      {screen === "quiz" && <Quiz />}

    </div>
  );
}

export default App;