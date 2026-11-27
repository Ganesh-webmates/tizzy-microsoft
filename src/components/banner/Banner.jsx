import './Banner.css';
import Swiper from 'swiper';
import 'swiper/css';
import mascot from '../../assets/images/Mascot-01.png';
import word from '../../assets/images/workspace-tools/Word.png';
import excel from '../../assets/images/workspace-tools/Excel.png';
import powerpoint from '../../assets/images/workspace-tools/PowerPoint.png';
import outlook from '../../assets/images/workspace-tools/Outlook.png';
import teams from '../../assets/images/workspace-tools/Teams.png';
import loop from '../../assets/images/workspace-tools/Loop.png';
import onenote from '../../assets/images/workspace-tools/OneNote.png';
import exchange from '../../assets/images/workspace-tools/Exchange.png';
import onedrive from '../../assets/images/workspace-tools/OneDrive.png';
import defender from '../../assets/images/workspace-tools/Defender.png';
import forms from '../../assets/images/workspace-tools/Forms.png';
import { ArrowUpRightIcon, CircleCheckIcon } from 'lucide-react';

function Banner() {
    return (
      <section className="workspace-page">
      <div className="workspace-hero" aria-labelledby="workspace-title">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-12 col-lg-7 col-xl-7">
              <div className="workspace-copy">
                <span className="section-title workspace-eyebrow">GOOGLE WORKSPACE FOR BUSINESS</span>
                <h1 className="main-title workspace-title">Work Better Together with <span>Microsoft 365</span></h1>
                <p className="p-content workspace-description">Bring your email, documents, meetings, and team collaboration together with Microsoft 365. Find the right business plan with help from Tizzy Cloud.</p>
                <div className="workspace-price" aria-label="Starting at 130 rupees per month">
                  <span>₹</span>
                  <strong>1560</strong>
                  <span>/ month</span>
                </div>
    
                <div className="workspace-actions">
                  <a className="workspace-action" href="#workspace-apps">View Plan <span aria-hidden="true"><ArrowUpRightIcon aria-label="arrow right icon" /></span></a>
                </div>
    
                <div className="workspace-benefits">
                  <span className="workspace-benefit">
                    <span className="workspace-benefit-icon" aria-hidden="true"><CircleCheckIcon aria-label="circle check icon" /></span>
                    Business Productivity
                  </span>
                  <span className="workspace-benefit">
                    <span className="workspace-benefit-icon" aria-hidden="true"><CircleCheckIcon aria-label="circle check icon" /></span>
                    Flexible Plans
                  </span>
                  <span className="workspace-benefit">
                    <span className="workspace-benefit-icon" aria-hidden="true"><CircleCheckIcon aria-label="circle check icon" /></span>
                    Expert Assistance
                  </span>
                </div>
              </div>
            </div>
            <div className="col-md-12 col-lg-5 col-xl-5">
              <div className="workspace-form-wrap position-relative">
                <form className="workspace-form" id="consultation-form" action="#" method="post">
                  <p className="form-kicker">We will help you choose the right plan. </p>
                  <h2 className="form-heading">Get Free Consultation</h2>
                  <div className="mb-3">
                    <label className="form-label" for="full-name">Full Name</label>
                    <input className="form-control" id="full-name" name="full_name" type="text" placeholder="e.g. Rahul Sharma" autocomplete="name" required />
                  </div>
                  <div className="mb-3">
                    <label className="form-label" for="business-email">Business Email</label>
                    <input className="form-control" id="business-email" name="business_email" type="email" placeholder="name@company.com" autocomplete="email" required />
                  </div>
    
                  <div className="mb-3">
                    <label className="form-label" for="phone-number">Phone Number</label>
                    <div className="phone-field" id="phone-field">
                      <input className="form-control" id="phone-number" name="phone" type="tel" inputmode="tel" placeholder="98765 43210" autocomplete="tel-national" required />
                    </div>
                  </div>
    
                  <div className="mb-3">
                    <label className="form-label" for="company-name">Company Name</label>
                    <input className="form-control" id="company-name" name="company_name" type="text" placeholder="Your company name" autocomplete="organization" />
                  </div>
    
                  <div className="mb-3">
                    <label className="form-label" for="user-count">Number of Users</label>
                    <select className="form-select" id="user-count" name="number_of_users" required>
                      <option value="" selected disabled>Select number of users</option>
                      <option value="1-10">1-10 Users</option>
                      <option value="11-25">11-25 Users</option>
                      <option value="26-50">26-50 Users</option>
                      <option value="51-100">51-100 Users</option>
                      <option value="100+">100+ Users</option>
                    </select>
                  </div>
    
                  <button className="submit-btn" type="submit">Get Started <span aria-hidden="true"> <ArrowUpRightIcon aria-label="arrow right icon" /></span></button>
                </form>
                <img className="workspace-character" src={mascot} alt="Mascot" />
              </div>
            </div>
          </div>
          <div className="mobile-md-none">
            <nav className="workspace-apps" id="workspace-apps" aria-label="Google Workspace apps">
              <a className="workspace-app" href="/" target="_blank" rel="noopener noreferrer">
                <img src={word} alt="Word icon" />
                <span>Word</span>
              </a>
              <a className="workspace-app" href="/" target="_blank" rel="noopener noreferrer">
                <img src={excel} alt="Excel icon" />
                <span>Excel</span>
              </a>
              <a className="workspace-app" href="/" target="_blank" rel="noopener noreferrer">
                <img src={powerpoint} alt="Powerpoint icon" />
                <span>Powerpoint</span>
              </a>
              <a className="workspace-app" href="/" target="_blank" rel="noopener noreferrer">
                <img src={outlook} alt="Outlook icon" />
                <span>Outlook</span>
              </a>
              <a className="workspace-app" href="/" target="_blank" rel="noopener noreferrer">
                <img src={teams} alt="Teams icon" />
                <span>Teams</span>
              </a>
              <a className="workspace-app" href="/" target="_blank" rel="noopener noreferrer">
                <img src={loop} alt="Loop icon" />
                <span>Loop</span>
              </a>
              <a className="workspace-app" href="/" target="_blank" rel="noopener noreferrer">
                <img src={onenote} alt="OneNote icon" />
                <span>OneNote</span>
              </a>
              <a className="workspace-app" href="/" target="_blank" rel="noopener noreferrer">
                <img src={exchange} alt="Exchange icon" />
                <span>Exchange</span>
              </a>
              <a className="workspace-app" href="/" target="_blank" rel="noopener noreferrer">
                <img src={onedrive} alt="OneDrive icon" />
                <span>OneDrive</span>
              </a>
              <a className="workspace-app" href="/" target="_blank" rel="noopener noreferrer">
                <img src={forms} alt="Forms icon" />
                <span>Forms</span>
              </a>
              <a className="workspace-app" href="/" target="_blank" rel="noopener noreferrer">
                <img src={defender} alt="Defender icon" />
                <span>Defender</span>
              </a>
            </nav>
          </div>
          <div className="desktop-md-none">
            <div className="workspace-apps workspace-apps-slider swiper-container">
              <div className="swiper-wrapper">
                <div className="swiper-slide">
                <a className="workspace-app" href="/" target="_blank" rel="noopener noreferrer">
                <img src={word} alt="Word icon" />
                <span>Word</span>
                </a>
                </div>
                <div className="swiper-slide">
                <a className="workspace-app" href="/" target="_blank" rel="noopener noreferrer">
                  <img src={excel} alt="Excel icon" />
                  <span>Excel</span>
                </a>
                </div>
                <div className="swiper-slide">
                <a className="workspace-app" href="/" target="_blank" rel="noopener noreferrer">
                  <img src={powerpoint} alt="Powerpoint icon" />
                  <span>Powerpoint</span>
                </a>
                </div>
                <div className="swiper-slide">
                <a className="workspace-app" href="/" target="_blank" rel="noopener noreferrer">
                  <img src={outlook} alt="Outlook icon" />
                  <span>Outlook</span>
                </a>
                </div>
                <div className="swiper-slide">
                <a className="workspace-app" href="/" target="_blank" rel="noopener noreferrer">
                  <img src={teams} alt="Teams icon" />
                  <span>Teams</span>
                </a>
                </div>
                <div className="swiper-slide">
                <a className="workspace-app" href="/" target="_blank" rel="noopener noreferrer">
                  <img src={loop} alt="Loop icon" />
                  <span>Loop</span>
                </a>
                </div>
                <div className="swiper-slide">
                <a className="workspace-app" href="/" target="_blank" rel="noopener noreferrer">
                  <img src={onenote} alt="OneNote icon" />
                  <span>OneNote</span>
                </a>
                </div>
                <div className="swiper-slide">
                <a className="workspace-app" href="/" target="_blank" rel="noopener noreferrer">
                  <img src={exchange} alt="Exchange icon" />
                  <span>Exchange</span>
                </a>
                </div>
                <div className="swiper-slide">
                <a className="workspace-app" href="/" target="_blank" rel="noopener noreferrer">
                  <img src={onedrive} alt="OneDrive icon" />
                  <span>OneDrive</span>
                </a>
                </div>
                <div className="swiper-slide">
                <a className="workspace-app" href="/" target="_blank" rel="noopener noreferrer">
                  <img src={forms} alt="Forms icon" />
                  <span>Forms</span>
                </a>
                </div>
                <div className="swiper-slide">
                <a className="workspace-app" href="/" target="_blank" rel="noopener noreferrer">
                  <img src={defender} alt="Defender icon" />
                  <span>Defender</span>
                </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    );
  }
  
  export default Banner;