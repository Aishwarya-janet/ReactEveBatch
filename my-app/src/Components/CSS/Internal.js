import React from 'react';

function Internal() {
  const myStyle = {
    backgroundColor: 'red',
    color: 'white',
    padding: '15px'
  };

  return (
    <div style={myStyle}>
      <h1>This is Internal CSS Component</h1>
    </div>
  );
}

export default Internal;