import React from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {
  // 1. Initialize the navigate function
  const navigate = useNavigate();

  // 2. Call navigate('/path') inside your button click handler
  const goToHomePage = () => {
    navigate('/home');
  };

  return (
    <div>
      <h1>Login Component</h1>
      <button onClick={goToHomePage}>Go to Home Page</button>
    </div>
  );
}

export default Login;