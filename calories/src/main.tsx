import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import { BrowserRouter } from "react-router";
import { ToastContainer } from "react-toastify";
import CssBaseline  from "@mui/material/CssBaseline";


createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <ToastContainer />
    <CssBaseline/>
    <App />
  </BrowserRouter>,
);
