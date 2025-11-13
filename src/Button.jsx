import React, { useState } from 'react';

const Button = () => {
  let [increment, setIncrement] = useState(1);

  let incHandler = () => {
    setIncrement((prev) => prev + 1);
  };
  let decHandler = () => {
    setIncrement((prev) => prev - 1);
  };
  let resetHandler = () => {
    setIncrement (0);
};

  return (
    <div>
      <h1>{increment}</h1>
      <button onClick={incHandler}>Increment</button>
      <button onClick={decHandler}>Decrement</button>
      <button onClick={resetHandler}>Reset</button>
    </div>
  );
};

export default Button;
