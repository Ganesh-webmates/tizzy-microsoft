import './Header.css';
import logo from '../../assets/images/logo.png';
import CloseMenu from '../../assets/images/icons/icon-x.svg';
import { ArrowUpRightIcon } from 'lucide-react';

function Header() {
    return (
        <header className="main-header g_header">
        <div className="offcanvas-menu">
          <div className="main-menu">
            <div className="container">
              <div className="mobile-menu d-flex justify-content-between align-items-center">
                <div className="logo-img">
                    <a href="index.html" aria-label="Tizzy Cloud logo"><img src={logo} className="main-logo" alt="Tizzy Cloud logo" /></a>
                </div>
                <div className="mobile-offcanvas d-flex align-items-center">
                    <a className="offcanvas-close" data-bs-toggle="offcanvas" href="#offcanvasExample" role="button" aria-controls="offcanvasExample" aria-label="Open mobile menu" title="Open mobile menu"><span className="toggle-img"></span></a>
                </div>
              <div className="offcanvas offcanvas-start menu-right" tabIndex="-1" id="offcanvasExample" aria-labelledby="offcanvasExampleLabel">
                <div className="offcanvas-header">
                  <a className="navbar" href="index.html" aria-label="Tizzy Cloud logo"><img src={logo} className="img" alt="Tizzy Cloud logo" /></a>
                  <button type="button" className="btn-close" data-bs-dismiss="offcanvas" aria-label="Close Menu"><img src={CloseMenu} alt="Close menu" /></button>
                </div>
                <div className="offcanvas-body">
                  <div className="main-nav">
                    <nav className="navbar navbar-expand-lg">
                      <div className="navbar-collapse" id="navbarSupportedContent">
                        <ul className="navbar-nav m-auto">
                          <li className="nav-item"><a className="nav-link active" href="#home" aria-label="Home">Home</a></li>
                          <li className="nav-item"><a className="nav-link" href="#plans" aria-label="Plans">Plans</a></li>
                          <li className="nav-item"><a className="nav-link" href="#features" aria-label="Features ">Features</a></li>
                          <li className="nav-item"><a className="nav-link" href="#why-tizzy" aria-label="Why Tizzy">Why Tizzy</a></li>
                          <li className="nav-item"><a className="nav-link" href="#product-demo" aria-label="Product Demo">Product Demo</a></li>
                          <li className="nav-item"><a className="nav-link" href="#faqs" aria-label="FAQs">FAQs</a></li>
                        </ul>
                        <div className="Workspace-right">
                        <a href="#contact" className="tp-btn-blue" aria-label="Talk To Expert">
                            <span className="tp-btn-blue-text">Talk To Expert</span>
                            <span className="tp-btn-blue-circle">
                                <ArrowUpRightIcon aria-label="Arrow up right icon" />
                            </span>
                        </a>
                        </div>
                      </div>
                    </nav>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        </div>
      </header>
    );
  }
  
  export default Header;
  