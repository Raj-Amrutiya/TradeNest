import React from "react";
import "../index.css";

function Footer() {
  return (
    <footer className="container-footer">
      <div className="footer-inner">
        <div className="footer-row">

          {/* Logo and Social Media */}

          <div className="footer-brand">
            <img
              className="footer-logo"
              src="/media/logo.svg"
              alt="Zerodha"
            />

            <p>
              © 2010 - 2026, Zerodha Broking Ltd.
              <br />
              All rights reserved.
            </p>

            <div className="footer-social">
              <i className="fa-brands fa-x-twitter" aria-label="X" />
              <i className="fa-brands fa-square-facebook" aria-label="Facebook" />
              <i className="fa-brands fa-instagram" aria-label="Instagram" />
              <i className="fa-brands fa-linkedin-in" aria-label="LinkedIn" />
            </div>

            <hr />

            <div className="footer-social">
              <i className="fa-brands fa-youtube" aria-label="YouTube" />
              <i className="fa-brands fa-whatsapp" aria-label="WhatsApp" />
              <i className="fa-brands fa-telegram" aria-label="Telegram" />
            </div>

            <div className="footer-badges">
              <img
                src="https://zerodha.com/static/images/google-play-badge-light.svg"
                alt="Get it on Google Play"
              />

              <img
                src="https://zerodha.com/static/images/appstore-badge-light.svg"
                alt="Download on the App Store"
              />
            </div>
          </div>

          {/* Account */}

          <div className="footer-col">
            <h2>Account</h2>

            <span>Open demat account</span>
            <span>Minor demat account</span>
            <span>NRI demat account</span>
            <span>HUF demat account</span>
            <span>Commodity</span>
            <span>Dematerialisation</span>
            <span>Fund transfer</span>
            <span>MTF</span>
          </div>

          {/* Support */}

          <div className="footer-col">
            <h2>Support</h2>

            <span>Contact us</span>
            <span>Support portal</span>
            <span>How to file a complaint?</span>
            <span>Status of your complaints</span>
            <span>Bulletin</span>
            <span>Circular</span>
            <span>Z-Connect blog</span>
            <span>Downloads</span>
          </div>

          {/* Company */}

          <div className="footer-col">
            <h2>Company</h2>

            <span>About</span>
            <span>Philosophy</span>
            <span>Press & media</span>
            <span>Careers</span>
            <span>Zerodha Cares (CSR)</span>
            <span>Zerodha.tech</span>
            <span>Open source</span>
            <span>Referral program</span>
          </div>

          {/* Quick Links */}

          <div className="footer-col">
            <h2>Quick links</h2>

            <span>Upcoming IPOs</span>
            <span>Brokerage charges</span>
            <span>Market holidays</span>
            <span>Economic calendar</span>
            <span>Calculators</span>
            <span>Markets</span>
            <span>Sectors</span>
            <span>Gift Nifty</span>
          </div>

        </div>

        {/* Footer Disclaimer */}

        <div className="footer-text">
          <p>
            Zerodha Broking Limited: Member of NSE, BSE, MCX & MSEI – SEBI
            Registration no.: INZ000031633 CDSL/NSDL: Depository services
            through Zerodha Broking Limited – SEBI Registration no.:
            IN-DP-431-2019, CIN: U65929KA2018PLC116815, Registered Address:
            #153/154, 4th Cross, Dollars Colony, Opp. Clarence Public School,
            J.P Nagar 4th Phase, Bengaluru - 560078, Karnataka, India.
            For any complaints pertaining to securities broking please
            write to <span>complaints@zerodha.com</span>, for DP related
            to <span>dp@zerodha.com</span>. Please ensure you carefully
            read the Risk Disclosure Document as prescribed by SEBI | ICF
          </p>

          <p>
            Procedure to file a complaint on <span>SEBI SCORES</span>/
            <span>SMARTODR</span>: Register on SCORES portal & SMARTODR.
            Mandatory details for filing complaints on SCORES: Name, PAN,
            Address, Mobile Number, E-mail ID. Benefits: Effective
            Communication, Speedy redressal of grievances
          </p>

          <p>
            <span>Smart Online Dispute Resolution</span> |{" "}
            <span>Grievances Redressal Mechanism</span> |{" "}
            <span>Project Jagrook by SEBI</span>
          </p>

          <p>
            Investments in securities market are subject to market risks;
            read all the related documents carefully before investing.
          </p>

          <p>
            Attention investors: 1) Stock brokers can accept securities
            as margins from clients only by way of pledge in the
            depository system w.e.f September 01, 2020. 2) Update your
            e-mail and phone number with your stock broker / depository
            participant and receive OTP directly from depository on your
            e-mail and/or mobile number to create pledge. 3) Check your
            securities / MF / bonds in the consolidated account statement
            issued by NSDL/CDSL every month.
          </p>

          <p>
            India's largest broker based on networth as per NSE.{" "}
            <span>NSE broker factsheet</span>
          </p>

          <p>
            "Prevent unauthorised transactions in your account. Update
            your mobile numbers/email IDs with your stock brokers/depository
            participants. Receive information of your transactions directly
            from Exchange/Depositories on your mobile/email at the end of
            the day. Issued in the interest of investors. KYC is one time
            exercise while dealing in securities markets - once KYC is done
            through a SEBI registered intermediary (broker, DP, Mutual Fund
            etc.), you need not undergo the same process again when you
            approach another intermediary." Dear Investor, if you are
            subscribing to an IPO, there is no need to issue a cheque.
            Please write the Bank account number and sign the IPO
            application form to authorize your bank to make payment in
            case of allotment. In case of non allotment the funds will
            remain in your bank account. As a business we don't give stock
            tips, and have not authorized anyone to trade on behalf of
            others. If you find anyone claiming to be part of Zerodha and
            offering such services, please <span>create a ticket here</span>.
          </p>

          <p>
            *Customers availing insurance advisory services offered by Ditto
            (Ditto Insurance Advisory Private Limited, formerly Tacterial
            Consulting Private Limited | IRDAI Registered Corporate Agent
            (Composite) License No CA0738) will not have access to the
            exchange investor grievance redressal forum, SEBI SCORES/ODR,
            or arbitration mechanism for such products.
          </p>

          <p>
            Fixed deposit products offered on this platform are third-party
            products (TPP) and are not Exchange traded products. These are
            offered through Blostem Fintech Private Limited. Zerodha Broking
            Limited (SEBI Registration No.: INZ000031633) is acting solely
            as a distributor for these products. Any disputes arising with
            respect to such distribution activity will not have access to
            SEBI SCORES/ODR, Exchange Investor Grievance Redressal Forum,
            or Arbitration mechanism. Fixed deposits are regulated by the
            Reserve Bank of India (RBI).
          </p>
        </div>

        {/* Bottom Links */}

        <div className="footer-bottom">
          <span>NSE</span>
          <span>BSE</span>
          <span>MCX</span>
          <span>MSEI</span>
          <span>Terms & conditions</span>
          <span>Policies & procedures</span>
          <span>Privacy policy</span>
          <span>Disclosure</span>
          <span>For investor's attention</span>
          <span>Investor charter</span>
          <span>Sitemap</span>
        </div>

      </div>
    </footer>
  );
}

export default Footer;