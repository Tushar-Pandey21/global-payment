import Bento from "./components/bento";
import CountriesSection from "./components/countries-section";
//import Expansion from "./components/expansion";
import Faq from "./components/faq";
import Film from "./components/film";
import CorridorSection from "./components/corridor-section";
import Hero from "./components/hero";
// import Kyc from "./components/kyc";
import Partners from "./components/partners";
import WhoWeServe from "./components/who-we-serve";
//import Pricing from "./components/pricing";
import Process from "./components/process";
import Testimonials from "./components/testimonials";

const Home = () => {
  return (
    <div>
      <Hero />
      <Film />
      <CorridorSection />
      <CountriesSection />
      <Process />
      <Bento />
      <Partners />
      <WhoWeServe />
      {/* <Kyc /> */}
      {/*<Pricing /> */} 
      {/*<Expansion />*/} 
      <Testimonials />
      <Faq />
    </div>
  );
};

export default Home;
