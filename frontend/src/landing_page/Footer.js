import React from 'react';

function Footer() {
  return (
    <footer className="bg-light border-top pt-5 pb-4 mt-5">
      <div className="container">
        <div className="row g-4">
          
          {/* Brand Info & Socials */}
          <div className="col-12 col-md-3">
            <div className="d-flex align-items-center mb-3">
              <div 
                className="bg-primary text-white d-flex align-items-center justify-content-center rounded-3 me-2" 
                style={{ width: "32px", height: "32px" }}
              >
                <i className="bi bi-graph-up-arrow fs-6"></i>
              </div>
              <span className="fw-bold fs-5 text-dark">
                Apex<span className="text-primary">Trade</span>
              </span>
            </div>
            <p className="text-muted small">
              © 2026 ApexTrade Broking Ltd.<br />All rights reserved.
            </p>
            <div className="d-flex gap-3 fs-5 text-secondary mt-3">
              <a href="#twitter" className="text-secondary"><i className="bi bi-twitter-x"></i></a>
              <a href="#facebook" className="text-secondary"><i className="bi bi-facebook"></i></a>
              <a href="#instagram" className="text-secondary"><i className="bi bi-instagram"></i></a>
              <a href="#linkedin" className="text-secondary"><i className="bi bi-linkedin"></i></a>
              <a href="#telegram" className="text-secondary"><i className="bi bi-telegram"></i></a>
            </div>
          </div>

          {/* Company Links */}
          <div className="col-6 col-md-2">
            <p className="fw-medium text-dark mb-3">Company</p>
            <ul className="list-unstyled lh-lg small">
              <li><a href="#about" className="text-muted text-decoration-none">About</a></li>
              <li><a href="#products" className="text-muted text-decoration-none">Products</a></li>
              <li><a href="#pricing" className="text-muted text-decoration-none">Pricing</a></li>
              <li><a href="#referral" className="text-muted text-decoration-none">Referral programme</a></li>
              <li><a href="#careers" className="text-muted text-decoration-none">Careers</a></li>
              <li><a href="#press" className="text-muted text-decoration-none">Press & media</a></li>
            </ul>
          </div>

          {/* Support Links */}
          <div className="col-6 col-md-2">
            <p className="fw-medium text-dark mb-3">Support</p>
            <ul className="list-unstyled lh-lg small">
              <li><a href="#contact" className="text-muted text-decoration-none">Contact us</a></li>
              <li><a href="#support" className="text-muted text-decoration-none">Support portal</a></li>
              <li><a href="#blog" className="text-muted text-decoration-none">Z-Connect blog</a></li>
              <li><a href="#charges" className="text-muted text-decoration-none">List of charges</a></li>
              <li><a href="#downloads" className="text-muted text-decoration-none">Downloads & resources</a></li>
            </ul>
          </div>

          {/* Account Links */}
          <div className="col-6 col-md-2">
            <p className="fw-medium text-dark mb-3">Account</p>
            <ul className="list-unstyled lh-lg small">
              <li><a href="#open-account" className="text-muted text-decoration-none">Open an account</a></li>
              <li><a href="#fund-transfer" className="text-muted text-decoration-none">Fund transfer</a></li>
              <li><a href="#60-day-challenge" className="text-muted text-decoration-none">60 day challenge</a></li>
            </ul>
          </div>

          {/* Ecosystem / Quick Links */}
          <div className="col-6 col-md-3">
            <p className="fw-medium text-dark mb-3">Ecosystem</p>
            <ul className="list-unstyled lh-lg small">
              <li><a href="#terminal" className="text-muted text-decoration-none">Apex Pro Terminal</a></li>
              <li><a href="#mobile" className="text-muted text-decoration-none">Apex Mobile App</a></li>
              <li><a href="#api" className="text-muted text-decoration-none">Developer APIs</a></li>
              <li><a href="#academy" className="text-muted text-decoration-none">Apex Academy</a></li>
            </ul>
          </div>

        </div>

        {/* Legal / Disclaimer Notice */}
        <div className="mt-5 pt-4 border-top text-muted" style={{ fontSize: "0.75rem", lineHeight: "1.6" }}>
          <p>
            ApexTrade Broking Ltd.: Member of NSE, BSE &amp; MCX – SEBI Registration no.: INZ000000000. 
            Regd. Office: ApexTrade Broking Ltd., Financial District, Hyderabad, India. 
            For any complaints pertaining to securities broking please write to complaints@apextrade.com.
          </p>
          <p>
            Procedure to file a complaint on SEBI SCORES: Register on SCORES portal. Mandatory details for filing complaints on SCORES: Name, PAN, Address, Mobile Number, E-mail ID. Benefits: Effective communication, speedy redressal of the grievances.
          </p>
          <p className="mb-0">
            Investments in securities market are subject to market risks; read all the related documents carefully before investing.
          </p>
        </div>

        {/* Footer Bottom Nav */}
        <div className="d-flex flex-wrap justify-content-center gap-4 mt-4 pt-3 text-muted small">
          <a href="#nse" className="text-muted text-decoration-none">NSE</a>
          <a href="#bse" className="text-muted text-decoration-none">BSE</a>
          <a href="#mcx" className="text-muted text-decoration-none">MCX</a>
          <a href="#terms" className="text-muted text-decoration-none">Terms &amp; conditions</a>
          <a href="#privacy" className="text-muted text-decoration-none">Privacy policy</a>
          <a href="#disclosure" className="text-muted text-decoration-none">Disclosure</a>
        </div>

      </div>
    </footer>
  );
}

export default Footer;