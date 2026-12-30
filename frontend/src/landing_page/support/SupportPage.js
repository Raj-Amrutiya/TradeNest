import React from "react";
import Hero from "./Hero";
import CreateTicket from "./CreateTicket";
import Footer from "../Footer";
import NavBar from "../Navbar";

function SupportPage() {
  return (
    <>
      <NavBar />
      <Hero />
      <CreateTicket />
      <Footer />
    </>
  );
}

export default SupportPage;