import Navbar from './components/Navbar'
import Hero from './components/Hero'
import YogaClassesSection from './components/YogaClassesSection'
import AboutSection from './components/AboutUs'
import ServicesSection from './components/ServicesSection'
import Programs from './components/Programs'
import YogaCards from './components/YogaCards'
import MeditationSection from './components/MeditationSection'
import OurFeatures from './components/OurFeatures'
import Reviews from './components/Reviews'
import ContactUs from './components/ContactUs'
import Footer from './components/Footer'

function App() {
  return (
    <div className="font-dm bg-white overflow-x-hidden">

    
      <div id="home">
        <Navbar />
        <Hero />
      </div>

      <div id="about">
        <AboutSection />
      </div>


      <div id="blog">
        <Programs />
      </div>

      <div id="teacher-training">
        <ServicesSection />
      </div>

    
      <div id="pricing">
        <MeditationSection />
      </div>

     
      <div id="class">
        <YogaClassesSection />
        <YogaCards />
      </div>

   
      <div id="features">
        <OurFeatures />
      </div>


      <div id="testimonials">
        <Reviews />
      </div>

 
      <div id="contact">
        <ContactUs />
        <Footer />
      </div>

    </div>
  )
}

export default App