import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setStepOneData } from '../../redux/slices/stepOneSlice';
import './Step1.scss';
import { useEffect } from "react";
import axiosClient from "../../api/axioaClient";
const Step1 = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const PORT_MIDDLEWARE = import.meta.env.VITE_MIDDLEWARE;
    // במקום Context
    const { date, time, style, categories } = useSelector((state) => state.stepOne);
    const [typeNames, setTypeNames] = React.useState([]);
    const [interestsNames, setInterestsNames] = React.useState([]);
    useEffect(() => {
        const fetchinterestsNames = async () => {
            const { data } = await axiosClient.get(`${PORT_MIDDLEWARE}/api/Interests/names`);
            setInterestsNames(data);
        };
        fetchinterestsNames();
    }, []);
    useEffect(() => {
        const fetchtypeNames = async () => {
            const { data } = await axiosClient.get(`${PORT_MIDDLEWARE}/api/Type/names`);
            setTypeNames(["בחר סגנון טיול", ...data]);
        };
        fetchtypeNames();
    }, []);
    const setField = (field, value) => {
        dispatch(setStepOneData({
            date,
            time,
            style,
            categories,
            [field]: value,
        }));
    };
    const handleNext = () => {
        navigate('/step2');
    };
    const handlePrev = () => {
        navigate('/');
    };
    const toggleCategory = (category) => {
        const updated = categories.includes(category)
            ? categories.filter((c) => c !== category)
            : [...categories, category];
        setField('categories', updated);
    };
    return (_jsx("div", { children: _jsxs("div", { children: [_jsxs("div", { className: "step-header", children: [_jsx("span", { className: "step-number" }), _jsxs("div", { children: [_jsx("h2", { children: "\u05E4\u05E8\u05D8\u05D9 \u05D4\u05D8\u05D9\u05D5\u05DC" }), _jsx("p", { children: "\u05D4\u05D2\u05D3\u05D9\u05E8\u05D5 \u05D0\u05EA \u05E1\u05D5\u05D2 \u05D4\u05D8\u05D9\u05D5\u05DC \u05E9\u05D0\u05EA\u05DD \u05DE\u05D7\u05E4\u05E9\u05D9\u05DD" })] })] }), _jsxs("div", { className: "input-group", children: [_jsx("label", { children: "\u05EA\u05D0\u05E8\u05D9\u05DA" }), _jsx("input", { type: "date", value: date, onChange: (e) => setField('date', e.target.value) })] }), _jsxs("div", { className: "input-group", children: [_jsx("label", { children: "\u05E9\u05E2\u05D4" }), _jsx("input", { type: "time", value: time, onChange: (e) => setField('time', e.target.value) })] }), _jsxs("div", { className: "input-group", children: [_jsx("label", { children: "\u05E1\u05D2\u05E0\u05D5\u05DF \u05D8\u05D9\u05D5\u05DC" }), _jsx("select", { className: "selectType", value: style, onChange: (e) => setField('style', e.target.value), children: typeNames.map((style) => (_jsx("option", { value: style, children: style }, style))) })] }), _jsxs("div", { className: "categories-section", children: [_jsx("h4", { children: "\u05EA\u05D7\u05D5\u05DE\u05D9 \u05E2\u05E0\u05D9\u05D9\u05DF" }), _jsx("div", { className: "categories-grid", children: interestsNames.map((cat) => (_jsx("button", { type: "button", className: `category-btn ${categories.includes(cat) ? 'active' : ''}`, onClick: () => toggleCategory(cat), children: cat }, cat))) })] }), _jsxs("div", { className: "buttons", children: [_jsx("button", { className: "prev-btn", children: "\u05D4\u05E7\u05D5\u05D3\u05DD" }), _jsx("button", { className: "next-btn", onClick: handleNext, children: "\u05D4\u05D1\u05D0" })] })] }) }));
};
export default Step1;
