import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Pagination, Autoplay } from 'swiper/modules';
import { ArrowRight } from 'lucide-react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';

import CurateImg1 from "../assets/images/curate-img1.png";
import CurateImg2 from "../assets/images/curate-img2.png";
import CurateImg3 from "../assets/images/curate-img3.png";


const CurateExperience = () => {
  const slides = [
    { title: "Restaurants", img: CurateImg1 },
    { title: "Experiences", img: CurateImg2 },
    { title: "Events", img: CurateImg3 },
    { title: "Restaurants", img: CurateImg1 }
  ]

  return (
    <section 
      className="min-h-[50vh] py-6 px-6 md:px-12 flex flex-col lg:flex-row items-center gap-12 overflow-hidden"
      
    >
      {/* Left Content */}
      <div className="lg:w-1/3 text-white space-y-8">
        <h2 className="text-5xl md:text-7xl font-serif leading-tight">
          Curate your experience as you like
        </h2>
        
        <button className="group flex items-center bg-[linear-gradient(180deg,_#AD8749_0%,_#DCBB75_100%)] rounded-[16px] text-white px-8 py-4 font-bold text-lg hover:scale-105 transition-transform duration-300">
          Book Tickets
          <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" />
        </button>
      </div>

      <div className="lg:w-2/3 w-full pl-8 md:pl-12 pr-0">
        <Swiper
          modules={[EffectCoverflow, Autoplay, Pagination]}
          effect={'coverflow'}
          grabCursor={true}
          centeredSlides={true}
          initialSlide={0}
          slidesPerView={1.4}
          loop={true}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          coverflowEffect={{
            rotate: 0,
            stretch: 0,
            depth: 200,   
            modifier: 1,  
            slideShadows: false,
          }}
          breakpoints={{
            768: { slidesPerView: 2.2 },
          }}
          className="curate-swiper"
        >
          {slides.map((slide, index) => (
            <SwiperSlide key={index} className="transition-all duration-500">
              {({ isActive }) => (
                <div className={`p-4 transition-all duration-500 ${isActive ? 'opacity-100 scale-100' : 'opacity-40 scale-75'}`}>
                  <div className="rounded-[1.5rem] overflow-hidden aspect-[4/5] mb-4">
                    <img 
                      src={slide.img} 
                      alt={slide.title} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="text-white text-center font-serif text-xl font-bold pb-2">
                    {slide.title}
                  </h3>
                </div>
              )}
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <style jsx global>{`
        .swiper-slide {
          display: flex;
          justify-content: center;
          align-items: center;
        }
      `}</style>
    </section>
  );
};

export default CurateExperience;