import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { useEffect } from "react";
import { setStepTwoData } from '../../redux/slices/stepTwoSlice';
import '../Step1/Step1.scss';
// import axios from "axios";
import axiosClient from "../../api/axioaClient";
const Step2 = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const PORT_MIDDLEWARE = import.meta.env.VITE_MIDDLEWARE;
    // מחברים את ה-state של Redux
    const { region, duration, startLocation } = useSelector((state) => state.stepTwo);
    const [areaNames, setareaNames] = React.useState([]);
    useEffect(() => {
        const fetchareaNames = async () => {
            const { data } = await axiosClient.get(`${PORT_MIDDLEWARE}/api/Erea/names`);
            setareaNames(["בחר אזור", ...data]);
        };
        fetchareaNames();
    }, []);
    const handleNext = () => {
        dispatch(setStepTwoData({ region, duration, startLocation }));
        navigate('/summary');
    };
    const handlePrev = () => {
        navigate('/step1');
    };
    const handleRegionChange = (value) => {
        dispatch(setStepTwoData({ region: value, duration, startLocation }));
    };
    const handleDurationChange = (value) => {
        dispatch(setStepTwoData({ region, duration: value, startLocation }));
    };
    const handleLocationChange = (value) => {
        dispatch(setStepTwoData({ region, duration, startLocation: value }));
    };
    return (_jsx("div", { className: "step2-container", children: _jsxs("div", { className: "step-card", children: [_jsx("div", { className: "step-header", children: _jsxs("div", { children: [_jsx("h2", { children: "\u05D0\u05D6\u05D5\u05E8 \u05D5\u05DE\u05D9\u05E7\u05D5\u05DD" }), _jsx("p", { children: "\u05D1\u05D7\u05E8\u05D5 \u05D0\u05D6\u05D5\u05E8, \u05D6\u05DE\u05DF \u05D5\u05DE\u05D9\u05E7\u05D5\u05DD \u05D9\u05E6\u05D9\u05D0\u05D4" })] }) }), _jsxs("div", { className: "input-group", children: [_jsx("label", { children: "\u05D0\u05D6\u05D5\u05E8" }), _jsx("select", { className: "selectType", value: region, onChange: e => handleRegionChange(e.target.value), children: areaNames.map((style) => (_jsx("option", { value: style, children: style }, style))) })] }), _jsxs("div", { className: "input-group", children: [_jsx("label", { children: "\u05D0\u05D5\u05E8\u05DA \u05D6\u05DE\u05DF" }), _jsx("input", { type: "number", placeholder: "\u05D0\u05D5\u05E8\u05DA \u05D6\u05DE\u05DF \u05D1\u05E9\u05E2\u05D5\u05EA", value: duration, onChange: e => handleDurationChange(Number(e.target.value)) })] }), _jsxs("div", { className: "input-group", children: [_jsx("label", { children: "\u05DE\u05D9\u05E7\u05D5\u05DD \u05D9\u05E6\u05D9\u05D0\u05D4" }), _jsx("input", { type: "text", placeholder: "\u05DE\u05D9\u05E7\u05D5\u05DD \u05D9\u05E6\u05D9\u05D0\u05D4", value: startLocation, onChange: e => handleLocationChange(e.target.value) })] }), _jsxs("div", { className: "buttons", children: [_jsx("button", { onClick: handlePrev, children: "\u05D4\u05E7\u05D5\u05D3\u05DD" }), _jsx("button", { onClick: handleNext, children: "\u05D4\u05D1\u05D0" })] })] }) }));
};
export default Step2;
