import React from "react";
import "./ErrorBox.scss"


type Props = {
  message: string;
  type?: string;
  onClose: () => void;
};

// const ErrorModal: React.FC<Props> = ({ message, onClose }) => {

// type Props = {
//   message: string;
//   type?: "api" | "validation" | "network" | "unknown";
//   onClose: () => void;
// };

//   return (
//     <div className="error-overlay" onClick={onClose}>
//       <div className={`error-modal ${type}`} onClick={(e) => e.stopPropagation()}>
//         <h3>שגיאה</h3>
//         <p>{message}</p>

//         <button onClick={onClose}>סגור</button>
//       </div>
//     </div>
//   );
// };




const ErrorModal: React.FC<Props> = ({
  message,
  type = "api",
  onClose,
}) => {
  return (
    <div className="error-overlay" onClick={onClose}>
      <div
        className={`error-modal ${type}`}
        onClick={(e) => e.stopPropagation()}
      >
        <h3>שגיאה</h3>
        <p>{message}</p>

        <button onClick={onClose}>סגור</button>
      </div>
    </div>
  );
};


export default ErrorModal;