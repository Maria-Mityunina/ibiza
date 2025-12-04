import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import "./styles/global.css";
import "./styles/fonts.css";
import { I18nProvider } from "./i18n/I18nProvider.jsx";

import { StartCampaignPopupProvider } from "./context/StartCampaignPopupContext.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <I18nProvider>
      <StartCampaignPopupProvider>
        <App />
      </StartCampaignPopupProvider>
    </I18nProvider>
  </React.StrictMode>
);
