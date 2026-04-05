import React from 'react';
import { useNavigate } from 'react-router-dom'; // make sure it's 'react-router-dom'

const Login = () => {
  const navigate = useNavigate();

  function login() {
    console.log("User logged in");
    navigate("/about"); // ✅ call navigate as a function
  }

  return (
    <>
      <h1>User Login</h1>
      <button onClick={login}>Login</button>
    </>
  );
}

export default Login;
