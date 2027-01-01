import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";

/* NavBar Import Sections */

import HomePage from "./landing_page/home/HomePage";
import SignupPage from "./landing_page/signup/Signup";
import AboutPage from "./landing_page/about/AboutPage";
import SupportPage from "./landing_page/support/SupportPage";
import PricingPage from "./landing_page/pricing/PricingPage";
import ProductPage from "./landing_page/products/ProductsPage";
import NotFoundPage from "./landing_page/NotFound";

/* Footer Import Sections */

/* Below Links from Account Folder */

import OpenAccount from "./landing_page/OpenAccount";
import MinorAccount from "./landing_page/Account/MinorAccount";
import NRIaccount from "./landing_page/Account/NRI demat account";
import HUFAccount from "./landing_page/Account/HUF demat account";
import Commodity from "./landing_page/Account/Commodity";
import MTF from "./landing_page/Account/MTF";
import FundtTransfer from "./landing_page/Account/Fund transfer";

/* Below Links from Company Folder */

import Careers from "./landing_page/Company/Careers";
import Opensource from "./landing_page/Company/OpenSource";
import Philosophy from "./landing_page/Company/Philosophy";
import Pressmedia from "./landing_page/Company/Press & media";
import Referralprogram from "./landing_page/Company/ReferralProgram";
import ZerodhaCaresCSR from "./landing_page/Company/Zerodha Cares (CSR)";
import Zerodhatech from "./landing_page/Company/Zerodha.tech";

/* Below Links from Support Folder */

import Circular from "./landing_page/support/Circular";
import Statusofyourcomplaints from "./landing_page/support/Status of your complaints";
import Downloads from "./landing_page/support/Downloads";
import Bulletin from "./landing_page/support/Bulletin";
import SupportPortal from "./landing_page/support/SupportPortal";
import ZConnectBlog from "./landing_page/support/Z-ConnectBlog";

/* Below Links from Quick links Folder */

import Brokeragecharges from "./landing_page/Quick links/Brokeragecharges";
import Calculators from "./landing_page/Quick links/Calculators";
import EconomicCalendar from "./landing_page/Quick links/EconomicCalendar";
import Giftnifty from "./landing_page/Quick links/GiftNifty";
import Marketholidays from "./landing_page/Quick links/Marketholidays";
import UPcommingIPOs from "./landing_page/Quick links/UpcomingIPOs";

import NavBar from "./landing_page/Navbar";
import Footer from "./landing_page/Footer";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <BrowserRouter>
    <NavBar />
    <Routes>
      {/* NavBar pages */}
      <Route path="/" element={<HomePage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/support" element={<SupportPage />} />
      <Route path="/pricing" element={<PricingPage />} />
      <Route path="/products" element={<ProductPage />} />

      {/* Footer pages - Account */}
      <Route path="/OpenAccount" element={<OpenAccount />} />
      <Route path="/MinorAccount" element={<MinorAccount />} />
      <Route path="/NRIaccount" element={<NRIaccount />} />
      <Route path="/HUFAccount" element={<HUFAccount />} />
      <Route path="/Commodity" element={<Commodity />} />
      <Route path="/MTF" element={<MTF />} />
      <Route path="/FundtTransfer" element={<FundtTransfer />} />

      {/* Footer pages - Company */}
      <Route path="/Careers" element={<Careers />} />
      <Route path="/Opensource" element={<Opensource />} />
      <Route path="/Philosophy" element={<Philosophy />} />
      <Route path="/Pressmedia" element={<Pressmedia />} />
      <Route path="/Referralprogram" element={<Referralprogram />} />
      <Route path="/zerodhaCaresCSR" element={<ZerodhaCaresCSR />} />
      <Route path="/Zerodhatech" element={<Zerodhatech />} />

      {/* Footer pages - Support */}
      <Route path="/Circular" element={<Circular />} />
      <Route
        path="/Statusofyourcomplaints"
        element={<Statusofyourcomplaints />}
      />
      <Route path="/Downloads" element={<Downloads />} />
      <Route path="/Bulletin" element={<Bulletin />} />
      <Route path="/SupportPortal" element={<SupportPortal />} />
      <Route path="/ZConnectBlog" element={<ZConnectBlog />} />

      {/* Footer pages - Quick links */}
      <Route path="/Brokeragecharges" element={<Brokeragecharges />} />
      <Route path="/Calculators" element={<Calculators />} />
      <Route path="/EconomicCalendar" element={<EconomicCalendar />} />
      <Route path="/Giftnifty" element={<Giftnifty />} />
      <Route path="/Marketholidays" element={<Marketholidays />} />
      <Route path="/UPcommingIPOs" element={<UPcommingIPOs />} />

      {/* Not Found page */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>

    <Footer />
  </BrowserRouter>
);