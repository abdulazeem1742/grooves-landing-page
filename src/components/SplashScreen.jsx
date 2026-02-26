import { useEffect } from "react";
import logo from "../assets/images/logo.png";

const SplashScreen = ({ onFinish }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className="fixed inset-0 flex items-center justify-center z-50"
      style={{ background: "linear-gradient(97deg, #283606 0%, #0F1500 100%)" }}
    >
      <img
        src={logo}
        alt="The Groves Logo"
        className="h-8 md:h-auto animate-logoReveal"
      />
    </div>
  );
};

export default SplashScreen;