

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTrip } from '../TripContext/TripContext';
import './Login.scss';

const Login: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [touched, setTouched] = useState(false);

  const { setData } = useTrip();
  const navigate = useNavigate();

  const isValid = username.trim() && password.trim();

  const handleLogin = () => {
    if (!isValid) return;

    setData({ user: username });
    navigate('/step1');
  };

  const handleGoogleLogin = () => {
    console.log('Google login clicked');
  };

  return (
    <div className="login-container">
      <h2>ברוכים הבאים</h2>

<p className="subtitle">
  התחברו כדי להמשיך למערכת
</p>
      <input
        type="text"
        placeholder="שם משתמש"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        onBlur={() => setTouched(true)}
      />

      <input
        type="password"
        placeholder="סיסמא"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        onBlur={() => setTouched(true)}
      />

      {touched && !isValid && (
        <div className="error-text">
          יש למלא שם משתמש וסיסמה
        </div>
      )}


      <button onClick={handleLogin} disabled={!isValid}>
        התחבר
      </button>

      <button className="google-btn" onClick={handleGoogleLogin}>
        <img
          src="https://developers.google.com/identity/images/g-logo.png"
          alt="Google"
        />
        התחברות עם Google
      </button>
    </div>
  );
};

export default Login;












05