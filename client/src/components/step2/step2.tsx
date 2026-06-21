import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../redux/store';
import { useEffect } from "react";
import { setStepTwoData } from '../../redux/slices/stepTwoSlice';
import '../Step1/Step1.scss';
// import axios from "axios";
import axiosClient from "../../api/axioaClient";

const Step2: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const PORT_MIDDLEWARE = import.meta.env.VITE_MIDDLEWARE;


  // מחברים את ה-state של Redux
  const { region, duration, startLocation } = useSelector(
    (state: RootState) => state.stepTwo
  );

  const [areaNames, setareaNames] = React.useState<string[]>([]);

  useEffect(() => {
    const fetchareaNames = async () => {
      const { data } = await axiosClient.get<string[]>(
        `${PORT_MIDDLEWARE}/api/Erea/names`
      );
      setareaNames(["בחר אזור", ...data]);
    };
    fetchareaNames();
   

  }, []);


  const handleNext = () => {
    dispatch(setStepTwoData({ region, duration, startLocation }));
    navigate('/summary');
  };

  const handlePrev = () => {
    navigate('/step1');
  };

  const handleRegionChange = (value: string) => {
    dispatch(setStepTwoData({ region: value, duration, startLocation }));
  };

  const handleDurationChange = (value: number) => {
    dispatch(setStepTwoData({ region, duration: value, startLocation }));
  };

  const handleLocationChange = (value: string) => {
    dispatch(setStepTwoData({ region, duration, startLocation: value }));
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
            className="selectType"
            value={region}
            onChange={e => handleRegionChange(e.target.value)}
          >
            {areaNames.map((style) => (
              <option key={style} value={style}>
                {style}
              </option>
            ))}
          </select>
          {/* <select
            value={names}
            onChange={e => handleRegionChange(e.target.value)}
          >
            <option value="">בחר אזור</option>
            <option value="צפון">צפון</option>
            <option value="נגב">נגב</option>
            <option value="ירושלים">ירושלים</option>
            <option value="מרכז">מרכז</option>
            <option value="חיפה">חיפה</option>
            <option value="שפלה">שפלה</option>
          </select> */}
        </div>

        <div className="input-group">
          <label>אורך זמן</label>
          <input
            type="number"
            placeholder="אורך זמן בשעות"
            value={duration}
            onChange={e => handleDurationChange(Number(e.target.value))}
          />
        </div>

        <div className="input-group">
          <label>מיקום יציאה</label>
          <input
            type="text"
            placeholder="מיקום יציאה"
            value={startLocation}
            onChange={e => handleLocationChange(e.target.value)}
          />
        </div>

        <div className="buttons">
          <button onClick={handlePrev}>הקודם</button>
          <button onClick={handleNext}>הבא</button>
        </div>
      </div>
    </div>
  );
};

export default Step2;
























