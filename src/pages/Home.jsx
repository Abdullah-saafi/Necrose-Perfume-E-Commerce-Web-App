import BrandShowSection from "../components/BrandShowSection";
import HeroArea from "../components/HeroArea";
import MenSection from "../components/MenSection";
import Navbar from "../components/Navbar";
import NewArrivalSection from "../components/NewArrivalSections";
import PremiumSection from "../components/PremiumSection";
import TesterSection from "../components/TesterSection";
import UnisexSextion from "../components/UnisexSextion";
import WomenSection from "../components/WomenSection";
import PolicySection from "../components/PolicySection";
import ConnectSection from "../components/ConnectSection";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <div className="Home relative">
      <Navbar />
      <HeroArea />
      <PremiumSection />
      <NewArrivalSection />
      <BrandShowSection />
      <MenSection />
      <WomenSection />
      <UnisexSextion />
      <PolicySection />
      <TesterSection />
      <ConnectSection />
      <Footer />
    </div>
  );
};

export default Home;
