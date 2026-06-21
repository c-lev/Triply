// import React, { createContext, useState, ReactNode } from 'react';

// export interface TripData {
//   date: string;
//   time: string;
//   tripStyle: string;
//   categories: string[];
//   region: string;
//   duration: string;
//   location: string;
// }

// interface TripContextProps {
//   data: TripData;
//   setData: (newData: Partial<TripData>) => void;
// }

// export const TripContext = createContext<TripContextProps>({
//   data: {
//     date: '',
//     time: '',
//     tripStyle: '',
//     categories: [],
//     region: '',
//     duration: '',
//     location: '',
//   },
//   setData: () => {},
// });

// export const TripProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
//   const [data, setDataState] = useState<TripData>({
//     date: '',
//     time: '',
//     tripStyle: '',
//     categories: [],
//     region: '',
//     duration: '',
//     location: '',
//   });

//   const setData = (newData: Partial<TripData>) => {
//     setDataState(prev => ({ ...prev, ...newData }));
//   };

//   return (
//     <TripContext.Provider value={{ data, setData }}>
//       {children}
//     </TripContext.Provider>
//   );
// };


// מצב אורח


import React, { createContext, useState, ReactNode, useContext } from 'react';

export interface TripData {
  user?: string;           // ✅ שמירת שם המשתמש
  date: string;
  time: string;
  tripStyle: string;
  categories: string[];
  region: string;
  duration: string;
  location: string;
}

interface TripContextProps {
  data: TripData;
  setData: (newData: Partial<TripData>) => void;
}

export const TripContext = createContext<TripContextProps | undefined>(undefined);

export const TripProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [data, setDataState] = useState<TripData>({
    user: '',
    date: '',
    time: '',
    tripStyle: '',
    categories: [],
    region: '',
    duration: '',
    location: '',
  });

  const setData = (newData: Partial<TripData>) => {
    setDataState(prev => ({ ...prev, ...newData }));
  };

  return <TripContext.Provider value={{ data, setData }}>{children}</TripContext.Provider>;
};

// ✅ Hook מותאם לשימוש בקומפוננטות
export const useTrip = () => {
  const context = useContext(TripContext);
  if (!context) throw new Error('useTrip must be used within a TripProvider');
  return context;
};