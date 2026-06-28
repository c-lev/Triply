import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { useDispatch } from 'react-redux';
// import { setUser } from '../../redux/slices/userSlice';
// import './Login.scss';
// import axios from "axios";
// import { getErrorMessage } from "../../utils/getErrorMessage";
// import ErrorModal from "../errorBox/ErrorBox";
// import axiosClient from "../../api/axioaClient";
// import { loginWithGoogle } from "../../auth";
// import type { User } from "firebase/auth";
// import { GoogleLogin } from '@react-oauth/google';
// const Login: React.FC = () => {
//   const [username, setUsername] = useState('');
//   const [phoneOrEmail, setPhoneOrEmail] = useState('');
//   const [touched, setTouched] = useState(false);
//   // const [error, setError] = useState<string | null>(null);
//   const navigate = useNavigate();
//   const dispatch = useDispatch();
//   // const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
//   // const isPhone = (value: string) => /^[0-9]{9,10}$/.test(value);
//   const isEmail = (value: string): boolean => {
//     const emailRegex =
//       /^(?=.{1,254}$)(?=.{1,64}@)[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;
//     return emailRegex.test(value.trim());
//   };
//   const isPhone = (value: string): boolean => {
//     const phone = value.replace(/[\s\-()]/g, "");
//     const phoneRegex = /^(?:\+?\d{1,3})?0?5\d{8}$/;
//     return phoneRegex.test(phone);
//   };
//   const isValid =
//     username.trim().length > 0 &&
//     (isEmail(phoneOrEmail) || isPhone(phoneOrEmail));
//   const PORT_MIDDLEWARE = import.meta.env.VITE_MIDDLEWARE;
//   const handleLogin = async () => {
//     console.log("I in login");
//     if (!isValid) return;
//     try {
//       const name = username;
//       const iphoneOrEmail = encodeURIComponent(phoneOrEmail);
//       const response = await axiosClient.post(
//         `${PORT_MIDDLEWARE}/api/User/found`,
//         {
//           name,
//           iphoneOrEmail
//         }
//       );
//       console.log("ween!!");
//       dispatch(setUser({ username, phoneOrEmail }));
//       console.log("to step1");
//       navigate("/step1");
//     } catch (error) {
//       console.log("Login failed");
//       // לא צריך setError
//     }
//   };
// //   dispatch(setUser({
// //     username: user.displayName ?? "",
// //     phoneOrEmail: user.email ?? ""
// //   }));
// //   navigate("/step1");
// // } catch (error: any) {
// //   console.log("Google login failed");
// // }
// //   };
// return (
//   <div className="login-container">
//     <h2>ברוכים הבאים</h2>
//     <p className="subtitle">התחברו כדי להמשיך למערכת</p>
//     <div className={`input-box ${username ? "filled" : ""}`}>
//       <label className="floating-label">שם משתמש</label>
//       <input
//         type="text"
//         value={username}
//         onChange={(e) => setUsername(e.target.value)}
//         onBlur={() => setTouched(true)}
//       />
//     </div>
//     <div className={`input-box ${phoneOrEmail ? "filled" : ""}`}>
//       <label className="floating-label">טלפון או אימייל</label>
//       <input
//         type="text"
//         value={phoneOrEmail}
//         onChange={(e) => setPhoneOrEmail(e.target.value)}
//         onBlur={() => setTouched(true)}
//       />
//     </div>
//     {touched && !isValid && (
//       <div className="error-text">
//         יש למלא טלפון או אימייל תקינים
//       </div>
//     )}
//     <button onClick={handleLogin} disabled={!isValid}>
//       התחבר
//     </button>
//     {/* <button className="google-btn" onClick={handleGoogleLogin}>
//         התחברות עם Google
//       </button> */}
//     <GoogleLogin onSuccess={handleGoogleLogin} onError={() => console.log("faild")} ></GoogleLogin>
//   </div>
// );
// };
// export default Login;
// import type { User } from "firebase/auth";
import { GoogleLogin } from '@react-oauth/google';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setUser } from '../../redux/slices/userSlice';
import './Login.scss';
import axiosClient from "../../api/axioaClient";
const Login = () => {
    const [username, setUsername] = useState('');
    const [phoneOrEmail, setPhoneOrEmail] = useState('');
    const [touched, setTouched] = useState(false);
    // const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();
    const dispatch = useDispatch();
    // const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    // const isPhone = (value: string) => /^[0-9]{9,10}$/.test(value);
    const isEmail = (value) => {
        const emailRegex = /^(?=.{1,254}$)(?=.{1,64}@)[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;
        return emailRegex.test(value.trim());
    };
    const isPhone = (value) => {
        const phone = value.replace(/[\s\-()]/g, "");
        const phoneRegex = /^(?:\+?\d{1,3})?0?5\d{8}$/;
        return phoneRegex.test(phone);
    };
    const isValid = username.trim().length > 0 &&
        (isEmail(phoneOrEmail) || isPhone(phoneOrEmail));
    const PORT_MIDDLEWARE = import.meta.env.VITE_MIDDLEWARE;
    const handleLogin = async () => {
        console.log("I in login");
        if (!isValid)
            return;
        try {
            const name = username;
            const iphoneOrEmail = encodeURIComponent(phoneOrEmail);
            const response = await axiosClient.post(`${PORT_MIDDLEWARE}/api/User/found`, {
                name,
                iphoneOrEmail
            });
            console.log("ween!!");
            dispatch(setUser({ username, phoneOrEmail }));
            console.log("to step1");
            navigate("/step1");
        }
        catch (error) {
            console.log("Login failed");
            // לא צריך setError
        }
    };
    // const handleGoogelLogin = async () => {
    //   try {
    //     const user: User | null = await loginWithGoogle();
    //     if (!user) return;
    //     dispatch(setUser({
    //       username: user.displayName ?? "",
    //       phoneOrEmail: user.email ?? ""
    //     }));
    //     navigate("/step1");
    //   } catch (error) {
    //     console.log("Google login failed");
    //   }
    // };
    return (_jsxs("div", { className: "login-container", children: [_jsx("h2", { children: "\u05D1\u05E8\u05D5\u05DB\u05D9\u05DD \u05D4\u05D1\u05D0\u05D9\u05DD" }), _jsx("p", { className: "subtitle", children: "\u05D4\u05EA\u05D7\u05D1\u05E8\u05D5 \u05DB\u05D3\u05D9 \u05DC\u05D4\u05DE\u05E9\u05D9\u05DA \u05DC\u05DE\u05E2\u05E8\u05DB\u05EA" }), _jsxs("div", { className: `input-box ${username ? "filled" : ""}`, children: [_jsx("label", { className: "floating-label", children: "\u05E9\u05DD \u05DE\u05E9\u05EA\u05DE\u05E9" }), _jsx("input", { type: "text", value: username, onChange: (e) => setUsername(e.target.value), onBlur: () => setTouched(true) })] }), _jsxs("div", { className: `input-box ${phoneOrEmail ? "filled" : ""}`, children: [_jsx("label", { className: "floating-label", children: "\u05D8\u05DC\u05E4\u05D5\u05DF \u05D0\u05D5 \u05D0\u05D9\u05DE\u05D9\u05D9\u05DC" }), _jsx("input", { type: "text", value: phoneOrEmail, onChange: (e) => setPhoneOrEmail(e.target.value), onBlur: () => setTouched(true) })] }), touched && !isValid && (_jsx("div", { className: "error-text", children: "\u05D9\u05E9 \u05DC\u05DE\u05DC\u05D0 \u05D8\u05DC\u05E4\u05D5\u05DF \u05D0\u05D5 \u05D0\u05D9\u05DE\u05D9\u05D9\u05DC \u05EA\u05E7\u05D9\u05E0\u05D9\u05DD" })), _jsx("button", { onClick: handleLogin, disabled: !isValid, children: "\u05D4\u05EA\u05D7\u05D1\u05E8" }), _jsx(GoogleLogin, { onSuccess: (credentialResponse) => {
                    console.log(credentialResponse);
                }, onError: () => console.log("login failed") })] }));
};
export default Login;
