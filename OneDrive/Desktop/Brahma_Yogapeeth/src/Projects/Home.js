import React from 'react'
import Navbar from './Components/Navbar'
import Slider from './Pages/Slider'
import About from './Pages/About';
import OurClub from './Pages/OurClub';
import Services from './Pages/Services';
import ChooseUS from './Pages/ChooseUS';
// import Team from './Pages/Team';
import News from './Pages/News';
import OurVision from './Pages/OurVision';
import ContactPage from './Pages/ContactPage';
import Footer from './Components/Footer';
// import Bali from './Pages/Bali';


const Home = () => {
  return (
    <div>
      <Navbar />
      <br />
      <Slider />
      <br />
      <About />
      <br />
      <OurClub />
      <br />
      <Services  />
      <br />
      <ChooseUS />
      <br/>
      <OurVision />
      <br />
      <News />
       <br />
      <ContactPage />
      <br />
      <Footer />
     
    </div>
  )
}
export default Home;