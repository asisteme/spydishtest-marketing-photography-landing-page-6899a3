import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import DinersSection from "./components/DinersSection.jsx";
import RestaurantsSection from "./components/RestaurantsSection.jsx";
import Testimonials from "./components/Testimonials.jsx";
import ContactForm from "./components/ContactForm.jsx";
import Footer from "./components/Footer.jsx";

const App = () => {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <DinersSection />
        <RestaurantsSection />
        <Testimonials />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
};

export default App;
