import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import './Summary.scss';
const Summary = () => {
    const navigate = useNavigate();
    const user = useSelector((state) => state.user);
    const stepOne = useSelector((state) => state.stepOne);
    const stepTwo = useSelector((state) => state.stepTwo);
    const handlePrev = () => navigate('/step2');
    const handlePlan = () => navigate('/route-detail');
    return (_jsx("div", { className: "summary-container", children: _jsxs("div", { children: [_jsx("h2", { children: "\u05E1\u05D9\u05DB\u05D5\u05DD \u05D4\u05E0\u05EA\u05D5\u05E0\u05D9\u05DD \u05E9\u05D4\u05D5\u05D6\u05E0\u05D5" }), _jsxs("p", { children: [_jsx("strong", { children: "\u05E9\u05DD \u05DE\u05E9\u05EA\u05DE\u05E9:" }), " ", user?.username] }), "        ", _jsxs("p", { children: [_jsx("strong", { children: "\u05EA\u05D0\u05E8\u05D9\u05DA:" }), " ", stepOne?.date] }), _jsxs("p", { children: [_jsx("strong", { children: "\u05E9\u05E2\u05D4:" }), " ", stepOne?.time] }), _jsxs("p", { children: [_jsx("strong", { children: "\u05E1\u05D2\u05E0\u05D5\u05DF \u05D8\u05D9\u05D5\u05DC:" }), " ", stepOne?.style] }), _jsxs("p", { children: [_jsx("strong", { children: "\u05EA\u05D7\u05D5\u05DE\u05D9 \u05E2\u05E0\u05D9\u05D9\u05DF:" }), " ", stepOne?.categories?.join(', ')] }), _jsxs("p", { children: [_jsx("strong", { children: "\u05D0\u05D6\u05D5\u05E8:" }), " ", stepTwo?.region] }), _jsxs("p", { children: [_jsx("strong", { children: "\u05DE\u05E9\u05DA \u05D6\u05DE\u05DF:" }), " ", stepTwo?.duration, " \u05E9\u05E2\u05D5\u05EA"] }), _jsxs("p", { children: [_jsx("strong", { children: "\u05DE\u05D9\u05E7\u05D5\u05DD \u05D9\u05E6\u05D9\u05D0\u05D4:" }), " ", stepTwo?.startLocation] }), _jsxs("div", { className: "buttons", children: [_jsx("button", { onClick: handlePrev, children: "\u05D4\u05E7\u05D5\u05D3\u05DD" }), _jsx("button", { onClick: handlePlan, children: "\u05EA\u05DB\u05E0\u05DF \u05DC\u05D9 \u05D0\u05EA \u05D4\u05DE\u05E1\u05DC\u05D5\u05DC" })] })] }) }));
};
export default Summary;
