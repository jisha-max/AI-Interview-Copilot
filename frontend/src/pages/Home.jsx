import { useEffect, useState } from "react";
import api from "../services/api";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import FeatureCard from "../components/FeatureCard";
import About from "../components/About";
import Stats from "../components/Stats";
import Testimonials from "../components/Testimonials";
import CallToAction from "../components/CallToAction";
import Footer from "../components/Footer";

function Home() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    api.get("/")
      .then((response) => {
        setMessage(response.data.message);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  return (
    <>
      <Navbar />

      {/* Backend Test */}
      {/* 
      <div
        style={{
          textAlign: "center",
          background: "#d1fae5",
          padding: "10px",
          fontWeight: "bold",
        }}
      >
        {message}
      </div>
      */}
     
     
      <Hero />
      <FeatureCard />
      <About />
      <Stats />
      <Testimonials />
      <CallToAction />
      <Footer />
    </>
  );
}

export default Home;