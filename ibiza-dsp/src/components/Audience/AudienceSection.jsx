import AudienceLeft from "./AudienceLeft";
import AudienceRight from "./AudienceRight";
import "./AudienceSection.css";

export default function AudienceSection() {
  return (
    <section className="audience-section">
      <AudienceLeft />
      <AudienceRight />
    </section>
  );
}
