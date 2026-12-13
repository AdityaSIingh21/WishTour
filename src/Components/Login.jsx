import React, { useState } from 'react';
import "./login.css";
import { Link } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleEmailChange = (event) => {
    setEmail(event.target.value);
  };

  const handlePasswordChange = (event) => {
    setPassword(event.target.value);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    // handle login logic here
  };

return (
    <form onSubmit={handleSubmit}>
    <div className='name'>WishTour</div>
      <label>
        Email:
        <input type="email" value={email}  placeholder='Enter your Email' onChange={handleEmailChange} />
      </label>
      <label>
        Password:
        <input type="password" value={password} name='password' placeholder='Enter your password' onChange={handlePasswordChange} />
      </label>
      <Link to={"/"}>
      <button type="submit">Login</button>
      </Link>
    </form>
  );
};

export default Login;
