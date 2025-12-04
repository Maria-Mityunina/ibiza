import "./GradientButton.css";
import { useStartCampaignPopup } from "../../context/StartCampaignPopupContext.jsx";

export default function GradientButton({
  as: Component = "button",
  children,
  className = "",
  onClick,
  ...props
}) {
  const { open } = useStartCampaignPopup();

  const handleClick = (event) => {
    if (typeof onClick === "function") {
      onClick(event);
    }

    if (!event.defaultPrevented) {
      open();
    }
  };

  return (
    <Component className={`gbtn ${className}`} onClick={handleClick} {...props}>
      <span className="gbtn__label">{children}</span>
    </Component>
  );
}
