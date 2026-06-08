import React, { useState } from "react";
import { evaluate } from "mathjs";
  

function Calculator() {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
    setInput(input + value);
  };

  const calculate = () => {
    try {
      setInput(evaluate(input).toString());
    } catch {
      setInput("Error");
    }
  };

  const clear = () => {
    setInput("");
  };

  return (
    <div style={styles.container}>
      <input
        type="text"
        value={input}
        readOnly
        style={styles.display}
      />

      <div style={styles.buttons}>
        {["7", "8", "9", "/",
          "4", "5", "6", "*",
          "1", "2", "3", "-",
          "0", ".", "=", "+"].map((btn) => (
          <button
            key={btn}
            onClick={() =>
              btn === "=" ? calculate() : handleClick(btn)
            }
            style={styles.button}
          >
            {btn}
          </button>
        ))}
      </div>

      <button onClick={clear} style={styles.clearButton}>
        Clear
      </button>
    </div>
  );
}

export default Calculator;

const styles = {
  container: {
    width: "250px",
    margin: "50px auto",
    textAlign: "center",
  },
  display: {
    width: "100%",
    height: "50px",
    fontSize: "20px",
    marginBottom: "10px",
    textAlign: "right",
  },
  buttons: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "5px",
  },
  button: {
    height: "50px",
    fontSize: "18px",
  },
  clearButton: {
    marginTop: "10px",
    width: "100%",
    height: "50px",
    fontSize: "18px",
    backgroundColor: "red",
    color: "white",
  },
};

