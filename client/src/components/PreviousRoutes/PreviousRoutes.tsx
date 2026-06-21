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


import React, { useState, useEffect } from 'react';
import { useTrip } from '../TripContext/TripContext';

interface PlannedRoute {
  id: number;
  summary: string;
}

const PreviousRoutes: React.FC = () => {
  const { data } = useTrip();
  const [routes, setRoutes] = useState<PlannedRoute[]>([]);

  useEffect(() => {
    // לדוגמה, שמירת כל המסלולים הקודמים ב-localStorage או בקונטקסט
    // כאן רק מחזירים את "location" מהנתונים האחרונים לדוגמה
    if (data.location) {
      setRoutes([{ id: Date.now(), summary: data.location }]);
    }
  }, [data.location]);

  return (
    <div>
      <h2>מסלולים קודמים</h2>
      {routes.length === 0 ? (
        <p>אין מסלולים קודמים</p>
      ) : (
        <ul>
          {routes.map(route => (
            <li key={route.id}>{route.summary}</li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default PreviousRoutes;