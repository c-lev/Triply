

// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { useTrip } from '../TripContext/TripContext';
// import './Login.scss';

// const Login: React.FC = () => {
//  const [username, setUsername] = useState('');
// const [phoneOrEmail, setPhoneOrEmail] = useState('');
// const [touched, setTouched] = useState(false);


//  const isEmail = (value: string) =>
//   /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

// const isPhone = (value: string) =>
//   /^[0-9]{9,10}$/.test(value);

// const isValid =
//   username.trim().length > 0 &&
//    (isEmail(phoneOrEmail) || isPhone(phoneOrEmail));
//   const { setData } = useTrip();
//   const navigate = useNavigate();



 



//   // const isValid = username.trim() && phoneOrEmail.trim();

//   const handleLogin = async () => {
//   if (!isValid) return;

//   try {
//     // בהמשך תשלחי:
//     // username
//     // phoneOrEmail

//     setData({ user: username });
//     navigate('/step1');
//   } catch (error) {
//     console.error(error);
//   }
// };
//   const handleGoogleLogin = () => {
//     console.log('Google login clicked');
//   };

//   return (
//     <div className="login-container">
//       <h2>ברוכים הבאים</h2>

// <p className="subtitle">
//   התחברו כדי להמשיך למערכת
// </p>
//       <input
//         type="text"
//         placeholder="שם משתמש"
//         value={username}
//         onChange={(e) => setUsername(e.target.value)}
//         onBlur={() => setTouched(true)}
//       />

//       <input
//   type="text"
//   placeholder="טלפון או אימייל"
//   value={phoneOrEmail}
//   onChange={(e) => setPhoneOrEmail(e.target.value)}
//   onBlur={() => setTouched(true)}
// />
// {touched && !isValid && (
//   <div className="error-text">
//     יש למלא שם משתמש וטלפון או אימייל
//   </div>
// )}

//       <button onClick={handleLogin} disabled={!isValid}>
//         התחבר
//       </button>

//       <button className="google-btn" onClick={handleGoogleLogin}>
//         <img
//           src="https://developers.google.com/identity/images/g-logo.png"
//           alt="Google"
//         />
//         התחברות עם Google
//       </button>
//     </div>
//   );
// };

// export default Login;







import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setUser } from '../../redux/slices/userSlice';
import './Login.scss';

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
  if (!isValid) return;

  try {
    // שליחה ל-Redux
    dispatch(setUser({ 
      username, 
      phoneOrEmail 
    }));

    // שמירת מידע מקומי אם רוצים

    // ניווט לדף הבא
    navigate('/step1');
  } catch (error) {
    console.error('Login error:', error);
  }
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

      <button className="google-btn" onClick={handleLogin}>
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

