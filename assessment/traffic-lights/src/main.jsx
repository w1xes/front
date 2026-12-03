import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import App from "./App.jsx";
import { AuthProvider } from "./auth/AuthProvider.jsx";
import { TrafficLightsProvider } from "./context/TrafficLightsContext.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* BASE_URL дорівнює "/" локально і "/<репозиторій>/" на GitHub Pages. */}
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <AuthProvider>
        <TrafficLightsProvider>
          <App />
        </TrafficLightsProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);
