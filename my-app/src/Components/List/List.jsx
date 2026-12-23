import React, { useState, useEffect } from 'react';

// 1. No dependency array: runs on mount AND on every state change (count OR name)
export function List() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');

  useEffect(() => {
    console.log('List: Component rendered (No dependency array)');
  });

  return (
    <div>
      <h2>List Component (No Dependency)</h2>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter name"
      />
    </div>
  );
}

// 2. Empty dependency array []: runs ONLY ONCE on initial mount
export function NewList() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');

  useEffect(() => {
    console.log('NewList: Component rendered ONCE (Empty dependency [])');
  }, []);

  return (
    <div>
      <h2>New List Component (Empty Dependency [])</h2>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter name"
      />
    </div>
  );
}

// 3. Specific dependency [count]: runs on mount AND only when 'count' changes
export function OldList() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');

  useEffect(() => {
    console.log('OldList: Component rendered because count changed:', count);
  }, [count]);

  return (
    <div>
      <h2>Old List Component (Depends on [count])</h2>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter name"
      />
    </div>
  );
}