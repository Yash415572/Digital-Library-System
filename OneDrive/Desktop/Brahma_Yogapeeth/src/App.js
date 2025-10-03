import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Services from "./Projects/Pages/Services";
import Choose from "./Projects/Pages/ChooseUS";
import News from "./Projects/Pages/News";
import OurVision from "./Projects/Pages/OurVision";
import ContactPage from "./Projects/Pages/ContactPage";
import OurClub from "./Projects/Pages/OurClub";
import Home from "./Projects/Home";
import Bali from "./Projects/Pages/Bali";
import DiscountCard from "./Projects/Components/DiscountCard";
import BookNowForm from "./Projects/Pages/BookNowForm";
import Navbar from "./Projects/Components/Navbar";
// import BookNowButton from "./Projects/Components/BookNowButton";
 

function App() {
  return (
    <Router>
      {/* Global navbar - sab routes par dikhega */}
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/choose" element={<Choose />} />
        <Route path="/news" element={<News />} />
        <Route path="/ourvision" element={<OurVision />} />
        <Route path="/contactpage" element={<ContactPage />} />
        <Route path="/ourclub" element={<OurClub />} />
        {/* <Route path="/services" element={<Services />} /> */}
        <Route path="/BookNowForm" element={<BookNowForm />} />
        <Route path="/Bali" element={<Bali />} />
        {/* <Route path="/BookFormComp" element={<BookNowButton />} /> */}
      </Routes>

      {/* Ye bhi global hai */}
      <DiscountCard />
    </Router>
  );
}

export default App;

