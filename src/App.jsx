import Navbar from "./Components/navigation.jsx";
import Hero from "./Components/hero.jsx";
import Footer from "./Components/footer.jsx";
import Services from "./Components/services.jsx";
import Contact from "./Components/contact.jsx";
import Models from "./Components/models.jsx";

function App() {
  return(
    <>
      <Navbar />
      <Hero/>
      <Services/>
      <Models/>
      <Contact/>
      <Footer/>
    </>
  );
}
export default App;