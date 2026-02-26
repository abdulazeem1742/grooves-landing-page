import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

import hero1 from "../assets/images/hero-bg.png";
import hero2 from "../assets/images/video-banner.png";
import { ArrowRight } from "lucide-react";

const slides = [
  {
    image: hero1,
    subtitle: "KHAWAJA YANNI",
    title: "The new era of luxury",
    desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
  },
  {
    image: hero2,
    subtitle: "KHAWAJA YANNI",
    title: "The new era of luxury 2",
    desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
  },
  {
    image: hero2,
    subtitle: "KHAWAJA YANNI",
    title: "The new era of luxury 3",
    desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
  },
];

const Hero = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      <Swiper
        modules={[Autoplay, Pagination, EffectFade]}
        effect="fade"
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        loop={true}
        className="h-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div
              className="relative h-screen w-full bg-cover bg-center transition-transform duration-1000 transform scale-105"
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />

              <div className="relative h-full max-w-7xl mx-auto px-6 flex flex-col justify-center pt-32">
                <div className="max-w-xl animate-fade-in-up">
                  <p className="text-white uppercase tracking-[0.4em] text-sm mb-4 font-semibold">
                    {slide.subtitle}
                  </p>

                  <h2 className="text-white text-3xl md:text-7xl font-serif mb-6 leading-tight drop-shadow-lg">
                    {slide.title}
                  </h2>

                  <p className="text-gray-300 text-lg mb-10 leading-relaxed font-light drop-shadow-md">
                    {slide.desc}
                  </p>
                  
                  <button className="group flex items-center bg-[linear-gradient(180deg,_#AD8749_0%,_#DCBB75_100%)] rounded-[16px] text-white px-6 py-2 font-bold text-lg hover:bg-[#b38f4d] transition-all duration-300 shadow-lg">
                    Book reservation now
                    <span className="ml-4 transform group-hover:translate-x-2 transition-transform">
                      <ArrowRight
                        size={40} 
                        className="text-white opacity-60 group-hover:opacity-100 group-hover:translate-x-2 transition-all" 
                      />
                    </span>
                  </button>
                </div>
              </div>

              <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-50">
                <div className="swiper-pagination !flex !space-x-3"></div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <style>
        {`
          .swiper-pagination-bullet {
            background: white !important;
            opacity: 0.5;
            width: 10px;
            height: 10px;
          }
          .swiper-pagination-bullet-active {
            opacity: 1;
            width: 20px;
            border-radius: 9999px;
            transition: all 0.3s ease;
          }
        `}
      </style>
    </section>
  );
};

export default Hero;