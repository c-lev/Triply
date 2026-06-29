import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// import React from 'react';
// import './PreviousRoutes.scss';
// interface Props {
//   savedRoutes: any[]; // מערך המסלולים הקודמים
// }
// const PreviousRoutes: React.FC<Props> = ({ savedRoutes }) => {
//   return (
//     <div className="previous-routes-container">
//       <h2>מסלולים קודמים</h2>
//       <ul>
//         {savedRoutes.map((route, index) => (
//           <li key={index}>{route.name || `מסלול ${index + 1}`}</li>
//         ))}
//       </ul>
//     </div>
//   );
// };
// export default PreviousRoutes;
// אורח
import { useState, useEffect } from 'react';
import { useTrip } from '../TripContext/TripContext';
const PreviousRoutes = () => {
    const { data } = useTrip();
    const [routes, setRoutes] = useState([]);
    useEffect(() => {
        // לדוגמה, שמירת כל המסלולים הקודמים ב-localStorage או בקונטקסט
        // כאן רק מחזירים את "location" מהנתונים האחרונים לדוגמה
        if (data.location) {
            setRoutes([{ id: Date.now(), summary: data.location }]);
        }
    }, [data.location]);
    return (_jsxs("div", { children: [_jsx("h2", { children: "\u05DE\u05E1\u05DC\u05D5\u05DC\u05D9\u05DD \u05E7\u05D5\u05D3\u05DE\u05D9\u05DD" }), routes.length === 0 ? (_jsx("p", { children: "\u05D0\u05D9\u05DF \u05DE\u05E1\u05DC\u05D5\u05DC\u05D9\u05DD \u05E7\u05D5\u05D3\u05DE\u05D9\u05DD" })) : (_jsx("ul", { children: routes.map(route => (_jsx("li", { children: route.summary }, route.id))) }))] }));
};
export default PreviousRoutes;
