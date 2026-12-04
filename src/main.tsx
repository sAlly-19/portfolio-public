import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import { setAppName } from "./lib/logger";

setAppName("portfolio-public");

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
