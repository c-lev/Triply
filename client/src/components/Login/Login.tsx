





import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setUser } from '../../redux/slices/userSlice';
import './Login.scss';
import axios from "axios";
const Login: React.FC = () => {
  const [username, setUsername] = useState('');
  const [phoneOrEmail, setPhoneOrEmail] = useState('');
  const [touched, setTouched] = useState(false);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  const isPhone = (value: string) => /^[0-9]{9,10}$/.test(value);

  const isValid = username.trim().length > 0 && (isEmail(phoneOrEmail) || isPhone(phoneOrEmail));

 const handleLogin = async () => {
  console.log("handleLogin clicked");
  if (!isValid) return;

  try {
    console.log("Login clicked - trying GET");

    // בקשה ראשונה לשרת הביניים
    const response = await axios.get(
      `http://localhost:3000/api/User/${encodeURIComponent(username)}/${encodeURIComponent(phoneOrEmail)}`
    );

    console.log("User found:", response.data);

    dispatch(setUser(username));
    navigate("/step1");
  } catch (error: any) {
    if (error.response?.status === 404) {
      console.log("User not found - sending POST to create");

      try {
        const postResponse = await axios.post(
          "http://localhost:3000/api/Users",
          {
            Name: username,
            PhoneOrEmail: phoneOrEmail,
          }
        );

        console.log("User created:", postResponse.data);

        dispatch(setUser(username));
        navigate("/step1");
      } catch (postError: any) {
        console.error("POST failed:", postError);
      }
    } else {
      console.error("GET failed with other error:", error);
    }
  }};

  const handleGoogleLogin = () => {
    console.log('Google login clicked');
  };

  return (
    <div className="login-container">
      <h2>ברוכים הבאים</h2>
      <p className="subtitle">התחברו כדי להמשיך למערכת</p>

      <input
        type="text"
        placeholder="שם משתמש"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        onBlur={() => setTouched(true)}
      />

      <input
        type="text"
        placeholder="טלפון או אימייל"
        value={phoneOrEmail}
        onChange={(e) => setPhoneOrEmail(e.target.value)}
        onBlur={() => setTouched(true)}
      />

      {touched && !isValid && (
        <div className="error-text">
          יש למלא שם משתמש וטלפון או אימייל תקינים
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

