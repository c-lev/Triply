
import { GoogleLogin } from '@react-oauth/google';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setUser } from '../../redux/slices/userSlice';
import './Login.scss';
import axios from "axios";
import { getErrorMessage } from "../../utils/getErrorMessage";
import ErrorModal from "../errorBox/ErrorBox";
import axiosClient from "../../api/axioaClient";
import { loginWithGoogle } from '../../auth';
import { jwtDecode } from "jwt-decode";

const Login: React.FC = () => {
  const [username, setUsername] = useState('');
  const [phoneOrEmail, setPhoneOrEmail] = useState('');
  const [touched, setTouched] = useState(false);
  // const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  // const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  // const isPhone = (value: string) => /^[0-9]{9,10}$/.test(value);
  const isEmail = (value: string): boolean => {
    const emailRegex =
      /^(?=.{1,254}$)(?=.{1,64}@)[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;
    return emailRegex.test(value.trim());
  };
  const isPhone = (value: string): boolean => {
    const phone = value.replace(/[\s\-()]/g, "");
    const phoneRegex = /^(?:\+?\d{1,3})?0?5\d{8}$/;

    return phoneRegex.test(phone);
  };

  
  const isValid =
    username.trim().length > 0 &&
    (isEmail(phoneOrEmail) || isPhone(phoneOrEmail));
  const PORT_MIDDLEWARE = import.meta.env.VITE_MIDDLEWARE;
  const handleLogin = async () => {
    console.log("I in login");
    if (!isValid) return;
    try {
      const name = username;
      const iphoneOrEmail = encodeURIComponent(phoneOrEmail);
      const response = await axiosClient.post(
        `${PORT_MIDDLEWARE}/api/User/found`,
        {
          name,
          iphoneOrEmail
        }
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
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
  if (e.key === "Enter" && isValid) {
    handleLogin();
  }
};
  const handleGoogleSuccess = async (credentialResponse: any) => {
    const token = credentialResponse.credential;
    const user: any = jwtDecode(token);
    console.log("name:", user.name);
    console.log("email:", user.email);
    const response = await axiosClient.post(`${PORT_MIDDLEWARE}/api/User/found`, {
      name: user.name,
      iphoneOrEmail: user.email
    });
    console.log(response);
      navigate("/step1");
  };
  const handleError = () => {
    console.log("login failed");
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
          onKeyDown={handleKeyDown}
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
          onKeyDown={handleKeyDown}
        />
      </div>
      {touched && !isValid && (
        <div className="error-text">
          יש למלא טלפון או אימייל תקינים
        </div>
      )}
      <button onClick={handleLogin} disabled={!isValid}>
        התחבר
      </button>
      <GoogleLogin
        onSuccess={handleGoogleSuccess}
        onError={handleError}
      />
    </div>
  );
}
export default Login;