import './Footer.css';
import logo from '../../assets/images/logo.png';

function Footer() {
    return (
      <footer className="site-footer">
        <div className="container">
          <div className="row justify-content-between">
            <div className="col-lg-4">
              <a href="index.html" aria-label="Tizzy Cloud logo"><img src={logo} className="site-footer-logo" alt="Tizzy Cloud Logo"/></a>
              <p className="site-footer-text">Authorised Google Workspace partner providing managed onboarding, cloud migration, and 24/7 dedicated enterprise support.</p>
              <div className="site-footer-badges">
                <span className="site-footer-badge"><i data-lucide="badge-check" aria-hidden="true"></i>Authorized Partner</span>
                <span className="site-footer-badge"><i data-lucide="shield" aria-hidden="true"></i>ISO 27001 Certified</span>
              </div>
              <a className="site-footer-phone" href="tel:+919000000000"><i data-lucide="phone" aria-hidden="true"></i>+91 90000 00000</a>
            </div>
            <div className="col-lg-8">
              <div className="row">
                <div className="col-md-4 col-sm-6 site-footer-col">
                  <button className="site-footer-title" type="button">Google Workspace</button>
                  <ul className="site-footer-links">
                    <li><a href="#plans">Starter Plan</a></li>
                    <li><a href="#plans">Business Standard</a></li>
                    <li><a href="#plans">Business Plus</a></li>
                    <li><a href="#consultation-form">Enterprise Solutions</a></li>
                    <li><a href="#consultation-form">Migration Service</a></li>
                  </ul>
                </div>
                <div className="col-md-4 col-sm-6 site-footer-col">
                  <button className="site-footer-title" type="button">Why Tizzy</button>
                  <ul className="site-footer-links">
                    <li><a href="#why-tizzy">Managed Setup</a></li>
                    <li><a href="#why-tizzy">Dedicated 24/7 Support</a></li>
                    <li><a href="#why-tizzy">Consolidated Billing</a></li>
                    <li><a href="#security-stay-title">Cloud Security</a></li>
                    <li><a href="#trust-business-title">Customer Stories</a></li>
                  </ul>
                </div>
                <div className="col-md-4 col-sm-6 site-footer-col">
                  <button className="site-footer-title" type="button">Resources &amp; Legal</button>
                  <ul className="site-footer-links">
                    <li><a href="#faqs">Knowledge Base</a></li>
                    <li><a href="#faqs">Setup Guides</a></li>
                    <li><a href="#faqs">FAQ</a></li>
                    <li><a href="#faqs">Privacy Policy</a></li>
                    <li><a href="#faqs">Terms of Service</a></li>
                    <li><a href="#security-stay-title">Security Commitment</a></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className="site-footer-bar">
            <div className="row align-items-center">
              <div className="col-md-8">
                <p className="site-footer-cert"><i data-lucide="shield-check" aria-hidden="true"></i>Authorized Google Cloud Partner &amp; ISO/IEC 27001 Certified Enterprise Provider</p>
              </div>
              <div className="col-md-4">
                <p className="site-footer-copy">&copy; 2026 Tizzy Cloud. All rights reserved.</p>
              </div>
            </div>
          </div>
        </div>
      </footer>
      
    );
  }
  
  export default Footer;