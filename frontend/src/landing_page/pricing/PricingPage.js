import React from "react";
import Hero from "./Hero";
import Brokerage from "./Brokerage";
import OpenAccount from "../OpenAccount";
import Footer from "../Footer";
import NavBar from "../Navbar";

function PricingPage() {
  return (
    <>
      <NavBar />
      <Hero />
      <Brokerage />
      <OpenAccount />
      <Footer />
    </>
  );
}

export default PricingPage;