import React, { useState } from 'react';

function Sample() {
  // Initialize state variable 'count' to 0 with setter 'setCount'
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    setCount(count - 1);
  };

  return (
    <div>
      <h1>Sample Component (useState Hook)</h1>
      <h2>Count : {count}</h2>
      <button onClick={increment}>Increment</button>
      <button onClick={decrement}>Decrement</button>
    </div>
  );
}

export default Sample;