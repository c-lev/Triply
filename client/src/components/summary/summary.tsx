import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from '../../redux/store';
import './Summary.scss';

const Summary: React.FC = () => {
  const navigate = useNavigate();

  const user = useSelector((state: RootState) => state.user);
  const stepOne = useSelector((state: RootState) => state.stepOne);
  const stepTwo = useSelector((state: RootState) => state.stepTwo);

  const handlePrev = () => navigate('/step2');
  const handlePlan = () => navigate('/route-detail');

  return (
    <div className="summary-container">
      <div>
        <h2>סיכום הנתונים שהוזנו</h2>

        <p><strong>שם משתמש:</strong> {user?.username}</p>        <p><strong>תאריך:</strong> {stepOne?.date}</p>
        <p><strong>שעה:</strong> {stepOne?.time}</p>
        <p><strong>סגנון טיול:</strong> {stepOne?.style}</p>
        <p><strong>תחומי עניין:</strong> {stepOne?.categories?.join(', ')}</p>
        <p><strong>אזור:</strong> {stepTwo?.region}</p>
        <p><strong>משך זמן:</strong> {stepTwo?.duration} שעות</p>
        <p><strong>מיקום יציאה:</strong> {stepTwo?.startLocation}</p>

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