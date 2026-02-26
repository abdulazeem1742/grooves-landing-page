import { ArrowRight } from 'lucide-react';

import CuisineImg1 from "../assets/images/cuisine-img1.png";
import CuisineImg2 from "../assets/images/cuisine-img2.png";
import CuisineImg3 from "../assets/images/cuisine-img3.png";
import CuisineImg4 from "../assets/images/cuisine-img4.png";

const CuisineSection = () => {


  const restaurants = [
    {
      title: "Vida Vera",
      price: "100 SR PER GUEST",
      image: CuisineImg1,
    },
    {
      title: "Zama Zulu",
      price: "100 SR PER GUEST",
      image: CuisineImg2,
    },
    {
      title: "Khawaja Yanni",
      price: "100 SR PER GUEST",
      image: CuisineImg3,
    },
    {
      title: "Yamagata",
      price: "100 SR PER GUEST",
      image: CuisineImg4,
    }
  ];

  return (
    <section className="min-h-screen py-6 px-6 md:px-12 lg:px-24 text-white">
      <div className="max-w-7xl mx-auto">
        
        <div className="text-center mb-16 space-y-6">
          <h2 className="text-4xl md:text-6xl font-serif tracking-tight">
            Experience the Finest Cuisine
          </h2>
          <p className="max-w-3xl mx-auto text-gray-300 text-sm md:text-base leading-relaxed opacity-90">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the 
            industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and 
            scrambled it to make a type specimen book.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {restaurants.map((item, index) => (
            <div 
              key={index} 
              className="bg-[#1A2403]/40 backdrop-blur-sm rounded-[2.5rem] p-4 border border-white/5 hover:border-[#C5A059]/30 transition-all duration-500 group cursor-pointer"
            >
              <div className="relative aspect-[16/10] md:aspect-[4/3] overflow-hidden rounded-[2rem] mb-6">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>

              <div className="px-4 pb-4 flex items-end justify-between">
                <div className="space-y-4">
                  <h3 className="text-2xl md:text-3xl font-serif group-hover:text-[#C5A059] transition-colors">
                    {item.title}
                  </h3>
                  
                  <div className="inline-block bg-[#C5A059] text-white px-5 py-1.5 rounded-full text-[10px] font-bold tracking-widest">
                    {item.price}
                  </div>
                </div>

                <div className="w-12 h-12 flex items-center justify-center transition-all duration-300 group-hover:white group-hover:text-white group-hover:border-white">
                  <ArrowRight size={22} className="group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CuisineSection;