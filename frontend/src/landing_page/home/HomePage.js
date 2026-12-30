import React from "react";
import Hero from "./Hero";
import Awards from "./Awards";
import Stats from "./Stats";
import Pricing from "./Pricing";
import Eductions from "./Eduction";
import OpenAccount from "../OpenAccount";
import Footer from "../Footer";
import NavBar from "../Navbar";

function HomePage() {
  return (
    <>
      <NavBar />
      <Hero />
      <Awards />
      <Stats />
      <Pricing />
      <Eductions />
      <OpenAccount />
      <Footer />
    </>
  );
}

export default HomePage;
