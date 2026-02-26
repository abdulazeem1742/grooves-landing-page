"use client"

import AttractionSlider from "../components/AttractionSection";
import CuisineSection from "../components/CuisineSection";
import CurateExperience from "../components/CurateSection";
import Footer from "../components/Footer";
import Header from "../components/Header";
import Hero from "../components/Hero";
import MapSection from "../components/MapSection";
import VideoSection from "../components/VideoSection";

const Home = () => {
  return (
    <>
      <Header />
      <Hero />
      <div
      style={{ background: 'linear-gradient(97deg, #283606 0%, #0F1500 100%)' }}
      >
      <VideoSection />
      <AttractionSlider />
      <CuisineSection />
      <CurateExperience />
      <MapSection />
      <Footer />
      </div>
    </>
  );
};

export default Home;