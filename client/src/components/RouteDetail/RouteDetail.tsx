// RouteDetail.tsx
import React from "react";
import styles from "./RouteDetail.module.scss";

export interface Stop {
  time: string;
  siteName: string;
  stayDuration: string;
  notes?: string;
}

export interface TripRoute {
  id: string;
  title: string;
  greeting?: string;
  stops: Stop[];
}

interface RouteDetailProps {
  route?: TripRoute | null;
  onNewRoute?: () => void;
  onPreviousRoutes?: () => void;
}

const RouteDetail: React.FC<RouteDetailProps> = ({
  route,
  onNewRoute,
  onPreviousRoutes,
}) => {
  if (!route) {
    return (
    <div className={styles.routeContainer}dir="rtl">
        <h2>טוען נתוני מסלול...</h2>
      </div>
    );
  }

  return (
    <div className={styles.routeContainer} dir="rtl">

    {/* <div className={styles.container} dir="rtl"> */}
      {/* ברכת שלום */}
      {route.greeting && (
        <div className={styles.greeting}>{route.greeting}</div>
      )}

      {/* כרטיס הטבלה */}
      <div className={styles.tableCard}>
        <h2 className={styles.title}>{route.title}</h2>

        <table className={styles.table}>
          <thead>
            <tr>
              <th>שעה</th>
              <th>שם אתר</th>
              <th>זמן שהייה</th>
            </tr>
          </thead>

          <tbody>
            {route.stops.map((stop, idx) => (
              <tr key={idx}>
                <td>{stop.time}</td>
                <td>{stop.siteName}</td>
                <td>{stop.stayDuration}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* כפתורים */}
      <div className={styles.actions}>
        <button className={styles.btn} onClick={onNewRoute}>
          מסלול חדש
        </button>

        <button className={styles.btn} onClick={onPreviousRoutes}>
          מסלולים קודמים
        </button>
      </div>
    </div>
  );
};

export default RouteDetail;