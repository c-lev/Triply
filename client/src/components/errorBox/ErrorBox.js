import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import "./ErrorBox.scss";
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
const ErrorModal = ({ message, type = "api", onClose, }) => {
    return (_jsx("div", { className: "error-overlay", onClick: onClose, children: _jsxs("div", { className: `error-modal ${type}`, onClick: (e) => e.stopPropagation(), children: [_jsx("h3", { children: "\u05E9\u05D2\u05D9\u05D0\u05D4" }), _jsx("p", { children: message }), _jsx("button", { onClick: onClose, children: "\u05E1\u05D2\u05D5\u05E8" })] }) }));
};
export default ErrorModal;
