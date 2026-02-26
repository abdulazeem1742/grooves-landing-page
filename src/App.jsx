import { useState } from "react";
import Home from "./pages/Home";
import SplashScreen from "./components/SplashScreen";

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading ? (
        <SplashScreen onFinish={() => setLoading(false)} />
      ) : (
        <Home />
      )}
    </>
  );
}

export default App;