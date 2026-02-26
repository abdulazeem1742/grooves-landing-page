import { ArrowRight } from 'lucide-react';

import MapImage from "../assets/images/map-image.png";


const MapSection = () => {
  return (
    <section 
      className="min-h-[50vh] py-6 px-6 md:px-12 lg:px-24 flex items-center justify-center"
      
    >
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        <div className="relative group overflow-hidden order-2 lg:order-1">
          <img 
            src={MapImage} 
            alt="The Groves Interactive Map"
            className="w-full h-full object-cover aspect-square md:aspect-video lg:aspect-square transition-transform duration-700 group-hover:scale-105"
          />
        </div>

        <div className="text-white space-y-6 lg:pl-12 order-1 lg:order-2">
          <div className="space-y-2">
            <span className="text-xs md:text-sm tracking-[0.3em] uppercase text-gray-400 font-semibold">
              Experience The Groves
            </span>
            <h2 className="text-4xl md:text-6xl font-serif leading-tight">
              Find your place leading
            </h2>
          </div>

          <p className="text-gray-300 text-sm md:text-base leading-relaxed max-w-lg opacity-80">
            Our interactive map will show you the way to the shops and restaurants that you want to see. 
            Navigate through the luxury landscape of The Groves with ease.
          </p>

          <button className="group relative flex items-center bg-[linear-gradient(180deg,_#AD8749_0%,_#DCBB75_100%)] rounded-[16px] text-white px-10 py-4 font-bold text-lg overflow-hidden transition-all duration-300 hover:bg-[#b38f4d] hover:shadow-[0_0_20px_rgba(197,160,89,0.4)]">
            <span className="relative z-10 flex items-center">
              Open the Map
              <ArrowRight className="ml-3 transition-transform duration-300 group-hover:translate-x-2" size={22} />
            </span>
          </button>
        </div>

      </div>
    </section>
  );
};

export default MapSection;