import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ServiceCards from "./components/ServiceCards";
import Sections from "./components/Sections";
import Partners from "./components/Partners";
import Footer from "./components/Footer";
function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Navbar />
      <Hero />
      <ServiceCards />
      <Sections />
      <Partners />
      <Footer />
    </>
  );
}

export default App;
