import React from "react";
import Hero from "./Hero";
import LeftSection from "./LeftSection";
import RightSection from "./RightSection";
import Univers from "./Univers";
import OpenAccount from "../OpenAccount";
import Footer from "../Footer";
import NavBar from "../Navbar";

function ProductsPage() {
  return (
    <>
      <NavBar />
      <Hero />
      <LeftSection />
      <RightSection />
      <Univers />
      <OpenAccount />
      <Footer />
    </>
  );
}

export default ProductsPage;