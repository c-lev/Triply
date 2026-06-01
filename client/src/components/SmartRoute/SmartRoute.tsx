// import React from 'react';



// import { useNavigate } from 'react-router-dom';
// import './SmartRoute.scss';

// interface Props {
//   routeData: any; // כאן תוכל להחליף לסוג שמתאר את המסלול
// }

// const SmartRoute: React.FC<Props> = ({ routeData }) => {
//   const navigate = useNavigate();
//   return (
//     <div className="smart-route-container">
//       <h2>המסלול החכם שלך</h2>
//       <button onClick={() => navigate('/previous-routes')}>מסלולים קודמים</button>
//       <div className="route-details">
//         {/* כאן תציג את המסלול החכם לפי הנתונים */}
//       </div>
//     </div>
//   );
// };

// export default SmartRoute;

// אורח

import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTrip } from '../TripContext/TripContext';

interface PlannedRoute {
  id: number;
  summary: string;
}

const SmartRoute: React.FC = () => {
  const { data, setData } = useTrip();
  const navigate = useNavigate();
  const [plannedRoute, setPlannedRoute] = useState<PlannedRoute | null>(null);

  useEffect(() => {
    // כאן יפעל "אלגוריתם חכם" - דוגמה
    const routeSummary = `טיול בסגנון ${data.tripStyle} ב-${data.region} במשך ${data.duration} שעות`;
    const newRoute = { id: Date.now(), summary: routeSummary };
    setPlannedRoute(newRoute);

    // שמירת המסלול ב-TripContext
    setData({ location: newRoute.summary });
  }, []);

  const handlePreviousRoutes = () => navigate('/previous-routes');

  return (
    <div>
      <h2>המסלול החכם שלך</h2>
      {plannedRoute && <p>{plannedRoute.summary}</p>}
      <button onClick={handlePreviousRoutes}>מסלולים קודמים</button>
    </div>
  );
};

export default SmartRoute;
