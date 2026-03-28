import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import ServicesBento from './components/ServicesBento';
import Process from './components/Process';
import FeaturedExperience from './components/FeaturedExperience';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <ServicesBento />
      <Process />
      <FeaturedExperience />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  );
}

