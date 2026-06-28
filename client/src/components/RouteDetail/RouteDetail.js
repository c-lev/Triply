import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import styles from "./RouteDetail.module.scss";
const RouteDetail = ({ route, onNewRoute, onPreviousRoutes, }) => {
    if (!route) {
        return (_jsx("div", { className: styles.routeContainer, dir: "rtl", children: _jsx("h2", { children: "\u05D8\u05D5\u05E2\u05DF \u05E0\u05EA\u05D5\u05E0\u05D9 \u05DE\u05E1\u05DC\u05D5\u05DC..." }) }));
    }
    return (_jsxs("div", { className: styles.routeContainer, dir: "rtl", children: [route.greeting && (_jsx("div", { className: styles.greeting, children: route.greeting })), _jsxs("div", { className: styles.tableCard, children: [_jsx("h2", { className: styles.title, children: route.title }), _jsxs("table", { className: styles.table, children: [_jsx("thead", { children: _jsxs("tr", { children: [_jsx("th", { children: "\u05E9\u05E2\u05D4" }), _jsx("th", { children: "\u05E9\u05DD \u05D0\u05EA\u05E8" }), _jsx("th", { children: "\u05D6\u05DE\u05DF \u05E9\u05D4\u05D9\u05D9\u05D4" })] }) }), _jsx("tbody", { children: route.stops.map((stop, idx) => (_jsxs("tr", { children: [_jsx("td", { children: stop.time }), _jsx("td", { children: stop.siteName }), _jsx("td", { children: stop.stayDuration })] }, idx))) })] })] }), _jsxs("div", { className: styles.actions, children: [_jsx("button", { className: styles.btn, onClick: onNewRoute, children: "\u05DE\u05E1\u05DC\u05D5\u05DC \u05D7\u05D3\u05E9" }), _jsx("button", { className: styles.btn, onClick: onPreviousRoutes, children: "\u05DE\u05E1\u05DC\u05D5\u05DC\u05D9\u05DD \u05E7\u05D5\u05D3\u05DE\u05D9\u05DD" })] })] }));
};
export default RouteDetail;
