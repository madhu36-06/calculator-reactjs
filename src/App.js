import React, { useState } from "react";
import "./App.css";

function App() {
  const [text, setText] = useState("");

  return (
    <div className="calculator">
      <div className="display">{text || "0"}</div>

      <div className="buttons">
        {["7","8","9","/",
          "4","5","6","*",
          "1","2","3","-",
          "0","C","=","+"].map((btn) => (
          <button
            key={btn}
            onClick={() => {
              if (btn === "C") setText("");
              else if (btn === "=") setText(eval(text).toString());
              else setText(text + btn);
            }}
          >
            {btn}
          </button>
        ))}
      </div>
    </div>
  );
}

export default App;

