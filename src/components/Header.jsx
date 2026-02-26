import { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import logo from "../assets/images/logo.png";
import tiktok from "../assets/images/tiktok.svg";
import insta from "../assets/images/insta.svg";
import twitter from "../assets/images/twitter.svg";
import snap from "../assets/images/snap.svg";
import CountryFlag from "../assets/images/country-flag.png";



const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navLinks = [
        "Dine with us",
        "Plan your visit",
        "Events",
        "View Groves Map",
        "Our Story",
        "Contact Us",
    ];

    return (
        <>

            <header className="absolute top-0 left-0 w-full z-50 bg-black/20 backdrop-blur-sm border-b border-white/10">
                <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                    <div className="flex-shrink-0">
                        <img src={logo} alt="The Groves Logo" className="h-8 md:h-auto" />
                    </div>

                    <div className="hidden md:flex items-center space-x-6">
                        <div className="flex items-center space-x-4 text-white">
                            <img src={tiktok} alt="tiktok" className="w-5 h-5" />
                            <img src={insta} alt="instagram" className="w-5 h-5" />
                            <img src={twitter} alt="twitter" className="w-5 h-5" />
                            <img src={snap} alt="snapchat" className="w-5 h-5" />
                        </div>

                        <button className="bg-[linear-gradient(180deg,_#AD8749_0%,_#DCBB75_100%)] rounded-[16px] text-white px-8 py-2 w-[142px] h-[48px] font-semibold hover:bg-[#AD8749] transition">
                            Log in
                        </button>

                        <div className="flex items-center text-white cursor-pointer group">
                            <ChevronDown
                                size={16}
                                className="mr-1 group-hover:rotate-180 transition-transform"
                            />
                            <img
                                src={CountryFlag}
                                alt="UK Flag"
                                className="mr-2"
                            />
                            <span className="text-sm font-medium uppercase tracking-wider">
                                English
                            </span>
                        </div>
                    </div>

                    <button
                        className="md:hidden text-white p-2"
                        onClick={() => setIsMenuOpen(true)}
                    >
                        <Menu size={28} />
                    </button>
                </div>


                {/* Desktop Navigation */}
                <nav className="hidden md:block border-t border-white/10 py-4">
                    <ul className="max-w-7xl mx-auto flex justify-between px-6 text-white text-xs font-bold tracking-[0.2em] uppercase">
                        {navLinks.map((link) => (
                            <li
                                key={link}
                                className="cursor-pointer hover:text-[#DCBB75] transition"
                            >
                                {link}
                            </li>
                        ))}
                    </ul>
                </nav>
            </header>

            <div
                className={`fixed inset-0 z-[9999] transform transition-transform duration-500 ease-in-out ${isMenuOpen ? "translate-x-0" : "translate-x-full"
                    }`}
            >
                <div
                    className="absolute inset-0 bg-black/60 backdrop-blur-md"
                    onClick={() => setIsMenuOpen(false)}
                />

                <div
                    className="relative h-full w-full flex flex-col overflow-y-auto"
                    style={{
                        background: "linear-gradient(180deg, #283606 0%, #0F1500 100%)",
                    }}
                >
                    <div className="flex items-center justify-between p-6">
                        <img src={logo} alt="The Groves Logo" className="h-10" />
                        <button onClick={() => setIsMenuOpen(false)} className="text-white">
                            <X size={32} />
                        </button>
                    </div>

                    <nav className="flex-1 px-6">
                        <ul className="space-y-5">
                            {navLinks.map((link) => (
                                <li
                                    key={link}
                                    className="text-white text-[12px] font-medium tracking-[0.10em] uppercase border-b border-white/10 py-2 cursor-pointer hover:text-[#DCBB75] transition"
                                >
                                    {link}
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div className="px-6 py-8 flex flex-col space-y-6">
                        <div className="flex items-center text-white cursor-pointer">
                            <ChevronDown size={16} className="mr-2" />
                            <img src={CountryFlag} alt="UK Flag" className="mr-2" />
                            <span className="text-sm font-medium uppercase tracking-wider">
                                English
                            </span>
                        </div>

                        <button className="w-[150px] bg-[linear-gradient(180deg,_#AD8749_0%,_#DCBB75_100%)] rounded-[16px] text-white py-4 font-bold text-lg shadow-lg">
                            Log in
                        </button>

                        <div className="flex justify-start space-x-6 pt-6">
                            <img src={tiktok} alt="tiktok" className="w-6 h-6 opacity-80" />
                            <img src={insta} alt="instagram" className="w-6 h-6 opacity-80" />
                            <img src={twitter} alt="twitter" className="w-6 h-6 opacity-80" />
                            <img src={snap} alt="snapchat" className="w-6 h-6 opacity-80" />
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Header;