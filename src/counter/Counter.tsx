import { useState } from "react";
import "../styles/Counter.scss";

export const Counter = () => {
  const [count, setCount] = useState<number>(0);
  const [inputValue, setInputValue] = useState<string>("");

  const handleIncrement = () => {
    setCount((prev) => prev + 1);
  };

  const handleDecrement = () => {
    setCount((prev) => prev - 1);
  };

  const handleReset = () => {
    setCount(0);
    setInputValue("");
  };

  const handleSetValue = () => {
    const numValue = parseInt(inputValue, 10);
    if (!isNaN(numValue)) {
      setCount(numValue);
      setInputValue("");
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  return (
    <div className="container">
      <div className="card counter">
        <h2>Counter</h2>

        <div className="display">
          <h3>{count}</h3>
        </div>

        <div className="controls">
          <button onClick={handleIncrement} aria-label="Increment">
            +
          </button>
          <button onClick={handleDecrement} aria-label="Decrement">
            -
          </button>
          <button onClick={handleReset}>Reset</button>
        </div>

        <div className="input-section">
          <label htmlFor="set_counter">Set Counter Value</label>
          <input
            id="set_counter"
            type="number"
            value={inputValue}
            onChange={handleInputChange}
            placeholder="Enter a number"
          />
          <button onClick={handleSetValue}>Set</button>
        </div>
      </div>
    </div>
  );
};
