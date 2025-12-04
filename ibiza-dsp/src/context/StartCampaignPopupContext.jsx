// src/context/StartCampaignPopupContext.jsx
import { createContext, useCallback, useContext, useState } from "react";
import { StartCampaignModal } from "../components/StartCampaign/StartCampaignModal.jsx";

const StartCampaignPopupContext = createContext(null);

export function StartCampaignPopupProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  return (
    <StartCampaignPopupContext.Provider value={{ open, close }}>
      {children}
      {/* модалка рендерится один раз на всём сайте */}
      <StartCampaignModal isOpen={isOpen} onClose={close} />
    </StartCampaignPopupContext.Provider>
  );
}

export function useStartCampaignPopup() {
  const ctx = useContext(StartCampaignPopupContext);
  if (!ctx) {
    throw new Error(
      "useStartCampaignPopup должен использоваться внутри StartCampaignPopupProvider"
    );
  }
  return ctx;
}
