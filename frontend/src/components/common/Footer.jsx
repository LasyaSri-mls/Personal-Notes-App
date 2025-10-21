import React from "react";

function Footer() {
  return (
    <footer className="section bg-footer mt-5">
      <div className="container footer-container">
        <div className="row footer-row">
          {/* Information Section */}
          <div className="col footer-col">
            <div className="footer-box">
              <h6 className="footer-heading text-uppercase text-white">
                Information
              </h6>
              <ul className="list-unstyled footer-link mt-4">
                <li><a href="#">Pages</a></li>
                <li><a href="#">Our Team</a></li>
                <li><a href="#">Features</a></li>
                <li><a href="#">Pricing</a></li>
              </ul>
            </div>
          </div>

          {/* Resources Section */}
          <div className="col footer-col">
            <div className="footer-box">
              <h6 className="footer-heading text-uppercase text-white">
                Resources
              </h6>
              <ul className="list-unstyled footer-link mt-4">
                <li><a href="#">Wikipedia</a></li>
                <li><a href="#">React Blog</a></li>
                <li><a href="#">Terms &amp; Service</a></li>
                <li><a href="#">Angular Dev</a></li>
              </ul>
            </div>
          </div>

          {/* Help Section */}
          <div className="col footer-col">
            <div className="footer-box">
              <h6 className="footer-heading text-uppercase text-white">Help</h6>
              <ul className="list-unstyled footer-link mt-4">
                <li><a href="#">Sign Up</a></li>
                <li><a href="#">Login</a></li>
                <li><a href="#">Terms of Services</a></li>
                <li><a href="#">Privacy Policy</a></li>
              </ul>
            </div>
          </div>

          {/* Contact Section */}
          <div className="col footer-col">
            <div className="footer-box">
              <h6 className="footer-heading text-uppercase text-white">
                Contact Us
              </h6>
              <p className="contact-info mt-4">
                Contact us if you need help with anything
              </p>
              <p className="contact-info">📞 +91 9999999999</p>
            </div>
          </div>
        </div>
      </div>

      <div className="text-center mt-5 footer-bottom">
        <p className="footer-alt mb-0 f-14">
          2025 © All Rights Reserved
        </p>
      </div>
    </footer>
  );
}

export default Footer;
