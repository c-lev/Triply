import React from "react";
import { useNavigate } from "react-router-dom";
import styles from "./RouteDetail.module.scss";
import RouteTable, { TripRoute } from "./RouteTable";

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
  const navigate = useNavigate();

  if (!route) {
    return (
      <div className={styles.routeContainer} dir="rtl">
        <h2>טוען נתוני מסלול...</h2>
      </div>
    );
  }

  return (
    <div className={styles.routeContainer} dir="rtl">

      {/* ברכה */}
      {route.greeting && (
        <div className={styles.greeting}>
          {route.greeting}
        </div>
      )}

      {/* טבלה */}
      <RouteTable route={route} />

      {/* כפתורים */}
      <div className={styles.actions}>
        <button className={styles.btn} onClick={onNewRoute}>
          מסלול חדש
        </button>

        <button
          className={styles.btn}
          onClick={() =>
            onPreviousRoutes ? onPreviousRoutes() : navigate("/routes")
          }
        >
          מסלולים קודמים
        </button>
      </div>
    </div>
  );
};

export default RouteDetail;