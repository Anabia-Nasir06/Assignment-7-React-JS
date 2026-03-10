import React, { useState } from "react";
import "./App.css";

function App() {
  const [text, setText] = useState("");

  return (
    <div className="container">
      <div className="card">
        <h2>Live Text Input</h2>

        <input
          type="text"
          placeholder="Type your name..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <p>You typed: {text}</p>
      </div>
    </div>
  );
}

export default App;
