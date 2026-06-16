import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setUser } from '../../redux/slices/userSlice';
import './Login.scss';
import axios from "axios";
import { getErrorMessage } from "../../utils/getErrorMessage";
import ErrorModal from "../errorBox/ErrorBox";
import axiosClient from "../../api/axioaClient";

const Login: React.FC = () => {
  const [username, setUsername] = useState('');
  const [phoneOrEmail, setPhoneOrEmail] = useState('');
  const [touched, setTouched] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  const isPhone = (value: string) => /^[0-9]{9,10}$/.test(value);

  const isValid =
    username.trim().length > 0 &&
    (isEmail(phoneOrEmail) || isPhone(phoneOrEmail));

  const PORT_MIDDLEWARE = import.meta.env.VITE_MIDDLEWARE;

  // const handleLogin = async () => {
  //   setError(null);
  //   console.log("handleLogin clicked");
  //   if (!isValid) return;

  //   try {
  //     const response = await axios.get(
  //       `${PORT_MIDDLEWARE}/api/User/${encodeURIComponent(username)}/${encodeURIComponent(phoneOrEmail)}`
  //     );

  //     console.log("User found:");

  //     dispatch(setUser({
  //       username,
  //       phoneOrEmail
  //     }));

  //     navigate("/step1");

  //   } catch (error) {
  //     const message = getErrorMessage(error);

  //     console.error("Login failed:", message);
  //     setError(message);
  //   }
  // };




const handleLogin = async () => {
  console.log("I in login");
  
  if (!isValid) return;
try {
  const response = await axiosClient.get(
    `/api/User/${encodeURIComponent(username)}/${encodeURIComponent(phoneOrEmail)}`
  );
  console.log("ween!!");
  

  dispatch(setUser({ username, phoneOrEmail }));
  console.log("to step1");
  
  navigate("/step1");
  } catch (error) {
    console.log("Login failed"); 
  // לא צריך setError
}
};






  return (
    <div className="login-container">
      <h2>ברוכים הבאים</h2>
      <p className="subtitle">התחברו כדי להמשיך למערכת</p>

      {/* שם משתמש */}
      <div className={`input-box ${username ? "filled" : ""}`}>
        <label className="floating-label">שם משתמש</label>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          onBlur={() => setTouched(true)}
        />
      </div>

      {/* טלפון / אימייל */}
      <div className={`input-box ${phoneOrEmail ? "filled" : ""}`}>
        <label className="floating-label">טלפון או אימייל</label>
        <input
          type="text"
          value={phoneOrEmail}
          onChange={(e) => setPhoneOrEmail(e.target.value)}
          onBlur={() => setTouched(true)}
        />
      </div>

      {touched && !isValid && (
        <div className="error-text">
          יש למלא טלפון או אימייל תקינים
        </div>
      )}

      {/* {error && (
        <div className="error-text">
          {error}
        </div>
      )} */}


      <button onClick={handleLogin} disabled={!isValid}>
        התחבר
      </button>

      <button className="google-btn" onClick={handleLogin}>
        התחברות עם Google
      </button>

      {/* {error && (
  <ErrorModal
    message={error}
    onClose={() => setError(null)}
  />
)} */}
    </div>
  );
};

export default Login;