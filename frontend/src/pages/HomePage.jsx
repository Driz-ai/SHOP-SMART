import HeroSection from "../home/HeroSection";
import Footer from "../layout/Footer";
import MobileMenu from "../layout/MobileMenu";
import Navbar from "../layout/Navbar";
function HomePage(){
  return(
    <div>
      <Navbar />
      <HeroSection />
      <Footer />
    </div>
  )
}
export default HomePage;
