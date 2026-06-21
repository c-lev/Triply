import React, { createContext, useState, ReactNode } from 'react';

// סוג הנתונים של הטיול
export interface TripData {
  date: string;
  time: string;
  tripStyle: string;
  categories: string[];
  region: string;
  duration: string;
  location: string;
}

// נתונים התחלתיים ריקים
const initialData: TripData = {
  date: '',
  time: '',
  tripStyle: '',
  categories: [],
  region: '',
  duration: '',
  location: '',
};

// סוג ההקשר
interface TripContextType {
  data: TripData;
  setData: (newData: Partial<TripData>) => void;
}

// יצירת Context עם ערך ברירת מחדל
export const TripContext = createContext<TripContextType>({
  data: initialData,
  setData: () => {},
});

// TripProvider – עוטף קומפוננטות ומספק להן Context
export const TripProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [data, setDataState] = useState<TripData>(initialData);

  const setData = (newData: Partial<TripData>) => {
    setDataState(prev => ({ ...prev, ...newData }));
  };

  return (
    <TripContext.Provider value={{ data, setData }}>
      {children}
    </TripContext.Provider>
  );
};