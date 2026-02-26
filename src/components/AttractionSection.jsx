import { ArrowRight } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';

import AttractionSlider1 from "../assets/images/slider-img1.png";
import AttractionSlider2 from "../assets/images/slider-img2.png";
import AttractionSlider3 from "../assets/images/slider-img3.png";
import AttractionSlider4 from "../assets/images/slider-img4.png";


const AttractionSlider = () => {
    const attractions = [
        { title: "Little Krazy", image: AttractionSlider1 },
        { title: "Hawanim", image: AttractionSlider2 },
        { title: "Groves City", image: AttractionSlider3 },
        { title: "Picnic Market", image: AttractionSlider4 },
        { title: "Little Krazy", image: AttractionSlider1 },
        { title: "Hawanim", image: AttractionSlider2 },
    ];

    return (
        <section
            className="py-24 px-6 md:px-12 lg:px-24 text-white overflow-hidden"

        >
            <div className="max-w-7xl mx-auto">
                <div className="mb-16 max-w-2xl">
                    <h2 className="text-4xl md:text-5xl font-serif leading-tight mb-8">
                        Book General Access ticket and enjoy the attractions for free
                    </h2>

                    <button className="flex items-center space-x-4 bg-[linear-gradient(180deg,_#AD8749_0%,_#DCBB75_100%)] rounded-[16px] text-white px-8 py-4 font-bold transition-transform hover:scale-105">
                        <span>Book General Access Ticket</span>
                        <ArrowRight size={20} />
                    </button>
                </div>

                <div className="relative ml-auto w-screen pr-0">
                    <Swiper
                        modules={[Autoplay]}
                        spaceBetween={20}
                        slidesPerView={1.2}
                        loop={true}
                        autoplay={{
                            delay: 3000,
                            disableOnInteraction: false,
                        }}
                        breakpoints={{
                            640: { slidesPerView: 2.2 },
                            1024: { slidesPerView: 4 },
                        }}
                        className="pb-12"
                    >
                        {attractions.map((item, index) => (
                            <SwiperSlide key={index}>
                                <div className="group cursor-pointer">
                                    <div className="relative aspect-[3/4] overflow-hidden rounded-[2.5rem] mb-4">
                                        <img
                                            src={item.image}
                                            alt={item.title}
                                            className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-500 group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </div>

                                    <h3 className="text-center font-serif text-xl tracking-wide group-hover:text-[#C5A059] transition-colors">
                                        {item.title}
                                    </h3>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </div>
        </section>
    );
};

export default AttractionSlider;