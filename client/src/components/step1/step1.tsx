
// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { useTrip } from '../TripContext/TripContext';
// import './Step1.scss';

// const Step1: React.FC = () => {
//   const { data, setData } = useTrip();
//   const navigate = useNavigate();

//   const [date, setDate] = useState(data.date);
//   const [time, setTime] = useState(data.time);
//   const [tripStyle, setTripStyle] = useState(data.tripStyle);
//   const [categories, setCategories] = useState<string[]>(data.categories);

//   const handleNext = () => {
//     setData({ date, time, tripStyle, categories });
//     navigate('/step2');
//   };

//   const handlePrev = () => {
//     navigate('/');
//   };

//   const toggleCategory = (category: string) => {
//     setCategories(prev =>
//       prev.includes(category)
//         ? prev.filter(c => c !== category)
//         : [...prev, category]
//     );
//   };

//   return (
//     <div>
//       <div>
//         <div className="step-header">
//           <span className="step-number"></span>

//           <div>
//             <h2>פרטי הטיול</h2>
//             <p>הגדירו את סוג הטיול שאתם מחפשים</p>
//           </div>
//         </div>

//         {/* תאריך */}
//         <div className="input-group">
//           <label>תאריך</label>

//           <input
//             type="date"
//             value={date}
//             onChange={e => setDate(e.target.value)}
//           />
//         </div>

//         {/* שעה */}
//         <div className="input-group">
//           <label>שעה</label>

//           <input
//             type="time"
//             value={time}
//             onChange={e => setTime(e.target.value)}
//           />
//         </div>

//         {/* סגנון טיול */}
//         <div className="input-group">
//           <label>סגנון טיול</label>

//           <select
//             className="selectType"
//             value={tripStyle}
//             onChange={e => setTripStyle(e.target.value)}
//           >
//             <option value="">בחר סגנון טיול</option>
//             <option value="מבוגרים">מבוגרים</option>
//             <option value="משפחות">משפחות</option>
//             <option value="נוער">נוער</option>
//             <option value="ילדים">ילדים</option>
//           </select>
//         </div>

//         {/* תחומי עניין */}
//         <div className="categories-section">
//           <h4>תחומי עניין</h4>

//           <div className="categories-grid">
//             {[
//               'תרבות-יהדות',
//               'היסטוריה',
//               'טבע',
//               'פארקים וחופים'
//             ].map(cat => (
//               <button
//                 type="button"
//                 key={cat}
//                 className={`category-btn ${
//                   categories.includes(cat) ? 'active' : ''
//                 }`}
//                 onClick={() => toggleCategory(cat)}
//               >
//                 {cat}
//               </button>
//             ))}
//           </div>
//         </div>

//         {/* כפתורים */}
//         <div className="buttons">
//           <button className="prev-btn" onClick={handlePrev}>
//             הקודם
//           </button>

//           <button className="next-btn" onClick={handleNext}>
//             הבא
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Step1;



import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../redux/store';
import { setStepOneData } from '../../redux/slices/stepOneSlice';
import './Step1.scss';

const Step1: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // במקום Context
  const { date, time, style, categories } = useSelector(
    (state: RootState) => state.stepOne
  );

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
            <option value="">בחר סגנון טיול</option>
            <option value="מבוגרים">מבוגרים</option>
            <option value="משפחות">משפחות</option>
            <option value="נוער">נוער</option>
            <option value="ילדים">ילדים</option>
          </select>
        </div>

        {/* תחומי עניין */}
        <div className="categories-section">
          <h4>תחומי עניין</h4>

          <div className="categories-grid">
            {['תרבות-יהדות', 'היסטוריה', 'טבע', 'פארקים וחופים'].map(
              (cat) => (
                <button
                  type="button"
                  key={cat}
                  className={`category-btn ${
                    categories.includes(cat) ? 'active' : ''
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