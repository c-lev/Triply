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

interface Props {
  route: TripRoute;
}

const RouteTable: React.FC<Props> = ({ route }) => {
  return (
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
  );
};

export default RouteTable;