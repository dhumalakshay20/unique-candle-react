import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import App from "./App.jsx";
import StoreProvider from "./context/StoreProvider.jsx";
import "./assets/css/style.css";
import "./assets/css/responsive.css";
import "./assets/css/theme.css";
import "./assets/css/woocommerce.css";
import "./assets/css/static.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <StoreProvider>
        <App />
      </StoreProvider>
    </BrowserRouter>
  </StrictMode>,
);
