// TravelRouteList.tsx
import React, { useState } from "react";
import styles from "./TravelRouteList.module.scss";
/* ─── טיפוסים ─── */
interface RouteEntry {
  time: string;
  site: string;
  duration: string;
}

interface TravelRoute {
  id: number;
  title: string;
  entries: RouteEntry[];
}

/* ─── נתוני דמה ─── */
const initialRoutes: TravelRoute[] = [
  {
    id: 1,
    title: "מסלול טיול בירושלים",
    entries: [
      { time: "08:30", site: "הכותל המערבי", duration: "45 דקות" },
      { time: "09:30", site: "מגדל דוד", duration: "שעה וחצי" },
      { time: "11:30", site: "שוק מחנה יהודה", duration: "שעתיים" },
      { time: "14:30", site: "מוזיאון ישראל", duration: "שעתיים" },
    ],
  },
  {
    id: 2,
    title: "מסלול טיול בצפת",
    entries: [
      { time: "09:00", site: 'בית הכנסת האר"י', duration: "שעה" },
      { time: "10:30", site: "המושבה העתיקה", duration: "שעה וחצי" },
      { time: "12:30", site: 'קבר הרשב"י במירון', duration: "שעה" },
    ],
  },
  {
    id: 3,
    title: "מסלול טיול בטבריה",
    entries: [
      { time: "08:00", site: 'קבר הרמב"ם', duration: "45 דקות" },
      { time: "09:15", site: "חוף הגנים", duration: "שעתיים" },
      { time: "12:00", site: "הטיילת", duration: "שעה" },
    ],
  },
];

/* ─── קומפוננטת רשימה ─── */
const TravelRouteList: React.FC = () => {
  return (
    <div className={styles.travelRouteList}>
      <div className={styles.stepHeader}>
        <h2>מסלולים קודמים</h2>
        <p>לחצו על המשולש להצגת פרטי המסלול המלאים</p>
      </div>

      {initialRoutes.map((route) => (
        <RouteCard key={route.id} route={route} />
      ))}
    </div>
  );
};

/* ─── קומפוננטת כרטיס מסלול ─── */
const RouteCard: React.FC<{ route: TravelRoute }> = ({ route }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`${styles.stepCard} ${styles.routeCard}`}>
      {/* שורת הכותרת */}
      <div className={styles.routeRow} onClick={() => setIsOpen(!isOpen)}>
        {/* משולש הקטן בצד ימין */}
        <span className={`${styles.triangle} ${isOpen ? styles.open : ""}`}>
          &#9660;
        </span>

        {/* שם המסלול */}
        <span className={styles.routeTitle}>{route.title}</span>
      </div>

      {/* תוכן מתפתח */}
      {isOpen && (
        <div className={styles.routeDetails}>
          <table className={styles.routeTable}>
            <thead>
              <tr>
                <th>שעה</th>
                <th>שם אתר</th>
                <th>זמן שהייה</th>
              </tr>
            </thead>
            <tbody>
              {route.entries.map((entry, idx) => (
                <tr key={idx}>
                  <td>{entry.time}</td>
                  <td>{entry.site}</td>
                  <td>{entry.duration}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default TravelRouteList;