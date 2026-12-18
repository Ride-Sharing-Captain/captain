import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { brand } from "./config/brand";
import "./global.css";

document.title = `${brand.name}`;
document
  .querySelector<HTMLMetaElement>('meta[name="description"]')
  ?.setAttribute("content", brand.metaDescription);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
