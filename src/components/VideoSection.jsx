import { Play, ArrowRight } from 'lucide-react';

import VideoBanner from "../assets/images/video-banner.png";

const VideoSection = () => {
  return (
    <section 
      className="min-h-screen py-20 px-6 flex flex-col items-center justify-center text-white"
      
    >
      <div className="max-w-3xl text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-serif mb-6 tracking-wide">
          Mall Of: Endless Possibilities
        </h2>
        <p className="text-gray-300 text-sm md:text-base leading-relaxed opacity-80">
          Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the 
          industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and 
          scrambled it to make a type specimen book.
        </p>
      </div>

      <div className="relative w-full max-w-4xl aspect-video overflow-hidden shadow-2xl mb-12 group cursor-pointer">
        <img 
          src={VideoBanner}
          alt="The Groves Entrance" 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition-colors">
          <div className="w-16 h-16 md:w-20 md:h-20 bg-white rounded-full flex items-center justify-center shadow-lg transform transition-transform group-hover:scale-110">
            <Play size={32} className="text-black fill-black ml-1" />
          </div>
        </div>
      </div>

      <div className="w-full max-w-4xl bg-white/5 border border-white/10 rounded-[2rem] p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between hover:bg-white/10 transition-colors cursor-pointer group">
        <div className="flex flex-col md:text-left">
          <span className="text-xs tracking-[0.3em] text-gray-400 uppercase mb-2 font-semibold">
            25 SR/GUEST
          </span>
          <h4 className="text-2xl md:text-3xl font-serif mb-3">
            Get your General Access Ticket
          </h4>
          <p className="text-gray-400 text-sm max-w-lg leading-relaxed">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum 
            has been the industry's standard dummy text e
          </p>
        </div>
        
        <div className="mt-8 md:mt-0">
          <ArrowRight 
            size={40} 
            className="text-white opacity-60 group-hover:opacity-100 group-hover:translate-x-2 transition-all" 
          />
        </div>
      </div>
    </section>
  );
};

export default VideoSection;