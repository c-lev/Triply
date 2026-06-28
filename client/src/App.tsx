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
import ErrorModal from "./components/errorBox/ErrorBox"
// import ErrorModal from ".src/components/ErrorModal/ErrorModal";
import { registerErrorHandler } from "./errors/errorBus";
import React from 'react';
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
import SplashScreen from './components/SplashScreen';
import './App.scss';
const App: React.FC = () => {
  const [error, setError] = useState<{ message: string; type: string } | null>(null);

  registerErrorHandler((message, type) => {
    setError({ message, type: type || "api" });
  });
 

  return (
    <Provider store={store}>
      <TripProvider>
        <div className="container">
          <div className="form-card">
            <Router>
              <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/step1" element={<Step1 />} />
                <Route path="/step2" element={<Step2 />} />
                <Route path="/summary" element={<Summary />} />
                <Route path="/previous-routes" element={<PreviousRoutes />} />
                <Route path="/route-detail" element={<RouteDetail />} />              </Routes>
            </Router>
            {error && (
              <ErrorModal
                message={error.message}
                type={error.type as any}
                onClose={() => setError(null)}
              />
            )}
            
    
   
          </div>
        </div>
      </TripProvider>
    </Provider>
  );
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