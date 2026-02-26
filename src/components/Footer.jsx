import React from 'react';

import logo from "../assets/images/logo.png";
import tiktok from "../assets/images/tiktok.svg";
import insta from "../assets/images/insta.svg";
import twitter from "../assets/images/twitter.svg";
import snap from "../assets/images/snap.svg";
import googlePlay from "../assets/images/google-play.png";
import appStore from "../assets/images/app-store.png";
import Visa from "../assets/images/visa.png";
import Mastercard from "../assets/images/mastercard.png";
import Amex from "../assets/images/express.png";

const Footer = () => {
  return (
    <footer className="w-full text-white pt-20 pb-10 px-6 md:px-12 lg:px-24 border-t border-white/10">
      
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-12 pb-16">
            <div className="flex-shrink-0 block md:hidden">
               <img src={logo} alt="" />
            </div>
          <h2 className="text-[50px] md:text-6xl font-serif max-w-xxl leading-tight">
            Join us for an <br /> unforgettable experience
          </h2>
          
          <div className="space-y-6">
            <p className="text-xs tracking-[0.2em] font-bold uppercase text-gray-400">
              Download The Groves App
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#" className="transition-transform hover:scale-105">
                <img src= {appStore}
                     alt="App Store" className="h-12 w-auto border border-white/20 rounded-lg" />
              </a>
              <a href="#" className="transition-transform hover:scale-105">
                <img src={googlePlay}
                     alt="Google Play" className="h-12 w-auto" />
              </a>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 py-16 text-sm">
          <div className="space-y-4">
            <p className="text-[13px] tracking-[0.3em] font-bold uppercase text-[#C5A059]">Location</p>
            <address className="not-italic text-gray-300 leading-relaxed">
              Al-Hizam Park<br />
              Al-Semairi, Yanbu Al Bahr 46455<br />
              Riyadh Saudi Arabia
            </address>
          </div>

          <div className="space-y-4">
            <p className="text-[13px] tracking-[0.3em] font-bold uppercase text-[#C5A059]">Working Hours</p>
            <div className="text-gray-300 space-y-2">
              <p>Sun until Thurs: 4:00PM</p>
              <p>Fri & Sat: 2:30PM</p>
              <div className="pt-2">
                <p className="text-white font-semibold">Gates Close at:</p>
                <p>Sat until Wed: 12:00AM</p>
                <p>Thu & Fri: 12:30AM</p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <p className="text-[13px] tracking-[0.3em] font-bold uppercase text-[#C5A059]">Guest Service Call</p>
            <div className="text-gray-300 space-y-1">
              <p className="hover:text-white transition-colors cursor-pointer">cc@thegroves-sa.com</p>
              <p>920001672</p>
              <p className="pt-2">+966556631309</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col space-y-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
            <div className="flex-shrink-0 hidden md:block">
               <img src={logo} alt="" />
            </div>

            
            <div className="flex items-center justify-center space-x-6 text-white">
                <img src={tiktok} alt="tiktok" />
                <img src={insta} alt="instagram" />
                <img src={twitter} alt="twitter" />
                <img src={snap} alt="snapchat" />
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-[15px] text-gray-400">
            <div className="flex flex-col md:flex-row items-center space-x-6">
              <a href="#" className="hover:text-white transition-colors">Terms & Conditions</a>
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <span>©2023 The Groves for Entertainment</span>
            </div>
            
            <div className="flex items-center space-x-4 opacity-70">
              <img src={Visa} alt="Visa" className="h-3" />
              <img src={Mastercard} alt="Mastercard" className="h-5" />
              <img src={Amex} alt="Amex" className="h-5" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;