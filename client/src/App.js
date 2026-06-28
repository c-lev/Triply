import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// import React from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import { TripProvider } from './components/TripContext/TripContext';
// import Login from './components/Login/Login';
// import Step1 from './components/step1/step1';
// import Step2 from './components/step2/step2';
// import Summary from './components/summary/summary';
// import SmartRoute from './components/SmartRoute/SmartRoute';
// import PreviousRoutes from './components/PreviousRoutes/PreviousRoutes';
// import './App.scss'
// const App: React.FC = () => {
//   return (
//     <TripProvider>
//       <div className='container'>
//         <div className='form-card'>
//       <Router>
//         <Routes>
//           {/* Route ברירת מחדל ל-Login */}
//           <Route path="/" element={<Login />} />
//           <Route path="/step1" element={<Step1 />} />
//           <Route path="/step2" element={<Step2 />} />
//           <Route path="/summary" element={<Summary />} />
//           <Route path="/smart-route" element={<SmartRoute />} />
//           <Route path="/previous-routes" element={<PreviousRoutes />} />
//         </Routes>
//       </Router>
//       </div>
//       </div>
//     </TripProvider>
//   );
// };
// export default App;
import { useState } from "react";
import ErrorModal from "./components/errorBox/ErrorBox";
// import ErrorModal from ".src/components/ErrorModal/ErrorModal";
import { registerErrorHandler } from "./errors/errorBus";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './redux/store'; // ודא שהנתיב נכון
import { TripProvider } from './components/TripContext/TripContext';
import Login from './components/Login/Login';
import Step1 from './components/step1/step1';
import Step2 from './components/step2/step2';
import Summary from './components/summary/summary';
// import SmartRoute from './components/SmartRoute/SmartRoute';
import PreviousRoutes from './components/PreviousRoutes/PreviousRoutes';
import RouteDetail from "./components/RouteDetail/RouteDetail";
import './App.scss';
const App = () => {
    const [error, setError] = useState(null);
    registerErrorHandler((message, type) => {
        setError({ message, type: type || "api" });
    });
    return (_jsx(Provider, { store: store, children: _jsx(TripProvider, { children: _jsx("div", { className: "container", children: _jsxs("div", { className: "form-card", children: [_jsx(Router, { children: _jsxs(Routes, { children: [_jsx(Route, { path: "/", element: _jsx(Login, {}) }), _jsx(Route, { path: "/step1", element: _jsx(Step1, {}) }), _jsx(Route, { path: "/step2", element: _jsx(Step2, {}) }), _jsx(Route, { path: "/summary", element: _jsx(Summary, {}) }), _jsx(Route, { path: "/previous-routes", element: _jsx(PreviousRoutes, {}) }), _jsx(Route, { path: "/route-detail", element: _jsx(RouteDetail, {}) }), "              "] }) }), error && (_jsx(ErrorModal, { message: error.message, type: error.type, onClose: () => setError(null) }))] }) }) }) }));
};
// const App: React.FC = () => {
//   return (
//     <Provider store={store}>
//       <TripProvider>
//         <Router>
//           <Routes>
//             <Route path="/" element={<Login />} />
//             <Route path="/step1" element={<Step1 />} />
//             <Route path="/step2" element={<Step2 />} />
//             <Route path="/summary" element={<Summary />} />
//             {/* <Route path="/smart-route" element={<SmartRoute />} /> */}
//             <Route path="/previous-routes" element={<PreviousRoutes />} />
//             <Route path="/route-detail" element={<RouteDetail />} />
//           </Routes>
//         </Router>
//       </TripProvider>
//     </Provider>
//   );
// };
export default App;
