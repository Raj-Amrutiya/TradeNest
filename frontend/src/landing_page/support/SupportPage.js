import React from "react";

import Hero from "./Hero";
import CreateTicket from "./CreateTicket";
import Circular from "./Circular";
import EconomicCalendar from "../Quick links/EconomicCalendar";
import Statusofyourcomplaints from "./Status of your complaints";
import Downloads from "./Downloads";
import Bulletin from "./Bulletin";
import SupportPortal from "./SupportPortal";
import ZConnectBlog from "./Z-ConnectBlog";


function SupportPage() {
  return (
    <>

      <Hero />
      <CreateTicket />
      <Circular />
      <EconomicCalendar />
      <Statusofyourcomplaints />
      <Downloads />
      <Bulletin />
      <SupportPortal />
      <ZConnectBlog />
    </>
  );
}

export default SupportPage;