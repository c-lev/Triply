import { jsx as _jsx } from "react/jsx-runtime";
import { createContext, useState } from 'react';
// נתונים התחלתיים ריקים
const initialData = {
    date: '',
    time: '',
    tripStyle: '',
    categories: [],
    region: '',
    duration: '',
    location: '',
};
// יצירת Context עם ערך ברירת מחדל
export const TripContext = createContext({
    data: initialData,
    setData: () => { },
});
// TripProvider – עוטף קומפוננטות ומספק להן Context
export const TripProvider = ({ children }) => {
    const [data, setDataState] = useState(initialData);
    const setData = (newData) => {
        setDataState(prev => ({ ...prev, ...newData }));
    };
    return (_jsx(TripContext.Provider, { value: { data, setData }, children: children }));
};
