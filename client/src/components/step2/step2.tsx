import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTrip } from '../TripContext/TripContext';
// import './Step2.scss';
import '../Step1/Step1.scss';

const Step2: React.FC = () => {
  const { data, setData } = useTrip();
  const navigate = useNavigate();

  const [region, setRegion] = useState(data.region);
  const [duration, setDuration] = useState(data.duration);
  const [location, setLocation] = useState(data.location);

  const handleNext = () => {
    setData({ region, duration, location });
    navigate('/summary');
  };

  const handlePrev = () => {
    navigate('/step1');
  };


return (
  <div className="step2-container">

    <div className="step-card">

      <div className="step-header">
        <div>
          <h2>אזור ומיקום</h2>
          <p>בחרו אזור, זמן ומיקום יציאה</p>
        </div>
      </div>

      <div className="input-group">
        <label>אזור</label>

        <select
          value={region}
          onChange={e => setRegion(e.target.value)}
        >
          <option value="">בחר אזור</option>
          <option value="צפון">צפון</option>
          <option value="נגב">נגב</option>
          <option value="ירושלים">ירושלים</option>
          <option value="מרכז">מרכז</option>
          <option value="חיפה">חיפה</option>
          <option value="שפלה">שפלה</option>
        </select>
      </div>

      <div className="input-group">
        <label>אורך זמן</label>

        <input
          type="number"
          placeholder="אורך זמן בשעות"
          value={duration}
          onChange={e => setDuration(e.target.value)}
        />
      </div>

      <div className="input-group">
        <label>מיקום יציאה</label>

        <input
          type="text"
          placeholder="מיקום יציאה"
          value={location}
          onChange={e => setLocation(e.target.value)}
        />
      </div>

      <div className="buttons">
        <button onClick={handlePrev}>
          הקודם
        </button>

        <button onClick={handleNext}>
          הבא
        </button>
      </div>

    </div>

  </div>
);

};

export default Step2;




























