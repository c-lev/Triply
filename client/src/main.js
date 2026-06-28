import { jsx as _jsx } from "react/jsx-runtime";
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';
import { GoogleOAuthProvider } from "@react-oauth/google";
const container = document.getElementById('root');
if (!container)
    throw new Error("Root container not found");
const root = createRoot(container);
root.render(_jsx(GoogleOAuthProvider, { clientId: "590859615710-vtjblem7ivtdsm9s6lbusis3d1lil0d5.apps.googleusercontent.com", children: _jsx(App, {}) }));
