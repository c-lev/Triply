

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTrip } from '../TripContext/TripContext';
import './Summary.scss';
const Summary: React.FC = () => {
  const { data } = useTrip();
  const navigate = useNavigate();

  const handlePrev = () => navigate('/step2');
  const handlePlan = () => navigate('/smart-route');

  return (
    <div className="summary-container">
    <div>
      <h2>סיכום הנתונים שהוזנו</h2>
      <p><strong>שם משתמש:</strong> {data.user}</p>
      <p><strong>תאריך:</strong> {data.date}</p>
      <p><strong>שעה:</strong> {data.time}</p>
      <p><strong>סגנון טיול:</strong> {data.tripStyle}</p>
      <p><strong>תחומי עניין:</strong> {data.categories.join(', ')}</p>
      <p><strong>אזור:</strong> {data.region}</p>
      <p><strong>משך זמן:</strong> {data.duration} שעות</p>
      <p><strong>מיקום יציאה:</strong> {data.location}</p>
<div className="buttons">

  <button onClick={handlePrev}>
    הקודם
  </button>

  <button onClick={handlePlan}>
    תכנן לי את המסלול
  </button>

</div>
    </div>
    </div>
  );
};

export default Summary;