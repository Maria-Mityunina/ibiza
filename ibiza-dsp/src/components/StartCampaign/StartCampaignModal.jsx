// src/components/StartCampaign/StartCampaignModal.jsx
import { useEffect } from "react";
import { StartCampaignBlock } from "./StartCampaignBlock";
import "./StartCampaign.css";

export function StartCampaignModal({ isOpen, onClose }) {
  // блокируем скролл страницы, пока открыт попап
  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="start-campaign-modal" onClick={onClose}>
      <div
        className="start-campaign-modal__inner"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="start-campaign-modal__close"
          type="button"
          onClick={onClose}
        >
          ✕
        </button>

        <StartCampaignBlock variant="popup" />
      </div>
    </div>
  );
}
