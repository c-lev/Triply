import { useState } from "react";
import ErrorModal from "./components/errorBox/ErrorBox";
import { registerErrorHandler } from "./errors/errorBus";
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Provider } from "react-redux";
import { store } from "./redux/store";
import { TripProvider } from "./components/TripContext/TripContext";
import TravelRouteList from "./components/TravelRouteList/TravelRouteList";

import Login from "./components/Login/Login";
import Step1 from "./components/step1/step1";
import Step2 from "./components/step2/step2";
import Summary from "./components/summary/summary";
import PreviousRoutes from "./components/PreviousRoutes/PreviousRoutes";
import RouteDetail from "./components/RouteDetail/RouteDetail";

import "./App.scss";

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

            <BrowserRouter>
              <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/step1" element={<Step1 />} />
                <Route path="/step2" element={<Step2 />} />
                <Route path="/summary" element={<Summary />} />
                <Route path="/previous-routes" element={<PreviousRoutes />} />
                <Route path="/route-detail" element={<RouteDetail />} />
                  <Route path="/routes" element={<TravelRouteList />} />

              </Routes>
            </BrowserRouter>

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

export default App;