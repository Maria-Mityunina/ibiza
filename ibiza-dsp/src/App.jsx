import "./App.css";
import Header from "./components/Header/Header.jsx";
import Hero from "./components/Hero/Hero.jsx";
import DspFeatures from "./components/DspFeatures/DspFeatures.jsx";
import ConnectAiSection from "./components/ConnectAiSection/ConnectAiSection";
import { PaymentModelsSection } from "./components/PaymentModels/PaymentModelsSection";
import AudienceSection from "./components/Audience/AudienceSection";
import Tracking from "./components/Tracking/Tracking";
import PlacementSection from "./components/Placement/PlacementSection";
import { StartCampaignSection } from "./components/StartCampaign/StartCampaignSection.jsx";
import Footer from "./components/Footer/Footer.jsx";

function App() {
  return (
    <div className="app">
      <Header />

      <Hero />

      <section>
        <DspFeatures />
      </section>

      <ConnectAiSection />
      <PaymentModelsSection />

      <section id="">
        <AudienceSection />
      </section>

      <Tracking />

      <section id="section-placement">
        <PlacementSection />
      </section>

      <section id="section-contacts">
        <StartCampaignSection />
      </section>

      <Footer />
    </div>
  );
}

export default App;
