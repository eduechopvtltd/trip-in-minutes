import Header from "../../components/Header/Header";
import CorporateHomePage from "../../components/common/CorporateHomePage";
import ExploreDestination from "../../components/common/ExploreDestination";
import FAQSection from "../../components/common/Faq";
import HomeAboutPage from "../../components/common/HomeAboutPage";
import Inquiryform from "../../components/common/Inquiryform";
import Footer from "../../components/footer/Footer";
import Services from "../services/Services";
import Testimonials from "../testimonials/Testimonials";

const Home = () => {
  return (
    <div className="w-full overflow-x-hidden">
      {/* HEADER / HERO */}
      <Header />

      {/* ABOUT */}
      <HomeAboutPage />

      {/* SERVICES */}
      <Services />

      {/* CORPORATE */}
      <CorporateHomePage />

      {/* DESTINATIONS */}
      <ExploreDestination />

      {/* TESTIMONIALS */}
      <Testimonials />

      {/* INQUIRY & FAQ */}
      <Inquiryform />
      <FAQSection />

      {/* FOOTER */}
      <Footer />
    </div>
  );
};

export default Home;
