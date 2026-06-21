
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../redux/store';
import { setStepOneData } from '../../redux/slices/stepOneSlice';
import './Step1.scss';
import { useEffect } from "react";
import axiosClient from "../../api/axioaClient";

const Step1: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const PORT_MIDDLEWARE = import.meta.env.VITE_MIDDLEWARE;
  // במקום Context
  const { date, time, style, categories } = useSelector(
    (state: RootState) => state.stepOne
  );

  const [typeNames, setTypeNames] = React.useState<string[]>([]);
  const [interestsNames, setInterestsNames] = React.useState<string[]>([]);

  useEffect(() => {
    const fetchinterestsNames = async () => {
      const { data } = await axiosClient.get<string[]>(
        `${PORT_MIDDLEWARE}/api/Interests/names`
      );
      setInterestsNames(data);
    };
    fetchinterestsNames();
  }, []);
  useEffect(() => {
    const fetchtypeNames = async () => {
      const { data } = await axiosClient.get<string[]>(
        `${PORT_MIDDLEWARE}/api/Type/names`
      );
      setTypeNames(["בחר סגנון טיול", ...data]);
    };
    fetchtypeNames();
  }, []);
  const setField = (field: string, value: any) => {
    dispatch(
      setStepOneData({
        date,
        time,
        style,
        categories,
        [field]: value,
      })
    );
  };

  const handleNext = () => {
    navigate('/step2');
  };
  const handlePrev = () => {
    navigate('/');
  };


  const toggleCategory = (category: string) => {
    const updated = categories.includes(category)
      ? categories.filter((c) => c !== category)
      : [...categories, category];

    setField('categories', updated);
  };

  return (
    <div>
      <div>
        <div className="step-header">
          <span className="step-number"></span>

          <div>
            <h2>פרטי הטיול</h2>
            <p>הגדירו את סוג הטיול שאתם מחפשים</p>
          </div>
        </div>

        {/* תאריך */}
        <div className="input-group">
          <label>תאריך</label>

          <input
            type="date"
            value={date}
            onChange={(e) => setField('date', e.target.value)}
          />
        </div>

        {/* שעה */}
        <div className="input-group">
          <label>שעה</label>

          <input
            type="time"
            value={time}
            onChange={(e) => setField('time', e.target.value)}
          />
        </div>

        {/* סגנון טיול */}
        <div className="input-group">
          <label>סגנון טיול</label>

          <select 
            className="selectType"
            value={style}
            onChange={(e) => setField('style', e.target.value)}
          >
            {typeNames.map((style) => (
              <option key={style} value={style}>
                {style}
              </option>
            ))}
          </select>
          
        </div>

        {/* תחומי עניין */}
        <div className="categories-section">
          <h4>תחומי עניין</h4>

          <div className="categories-grid">
            {interestsNames.map(
              (cat) => (
                <button
                  type="button"
                  key={cat}
                  className={`category-btn ${categories.includes(cat) ? 'active' : ''
                    }`}
                  onClick={() => toggleCategory(cat)}
                >
                  {cat}
                </button>
              )
            )}
          </div>
        </div>

        {/* כפתורים */}
        <div className="buttons">
          <button className="prev-btn">
            הקודם
          </button>

          <button className="next-btn" onClick={handleNext}>
            הבא
          </button>
        </div>


      </div>
    </div>
  );
};

export default Step1;