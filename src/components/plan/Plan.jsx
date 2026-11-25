import React, { useState } from 'react';
import './Plan.css';
import { Check, ArrowUpRightIcon } from 'lucide-react';
import Vector115 from '../../assets/images/bg/Vector-115.png';
import Vector114 from '../../assets/images/bg/Vector-114.png';
import Vector116 from '../../assets/images/bg/Vector-116.png';

function Plan() {

  const [activeTab, setActiveTab] = useState('teams');
  const [activeCopilotTab, setActiveCopilotTab] = useState('with-teams');

    return (

      <section className="workspace-plans-section section-spacing" id="plans">
        <div className="container">
          <div className="row">
            <div className="col-lg-12 text-center">
              <h2 className="main-title"><span className="color-000000">Find the Right Microsoft 365 Plan for <br /></span>Your Team</h2>
              <p className="small-text">Explore Microsoft 365 plans designed for your business needs. Compare features and connect with our team for the right solution.</p>
            </div>
          </div>
          <div className="row justify-content-center">
            <div className="col-lg-6 col-md-8 col-12">
                <div className="plan-tabs" role="tablist">
                    <button
                        type="button"
                        role="tab"
                        aria-selected={activeTab === 'teams'}
                        className={`plan-tab ${activeTab === 'teams' ? 'active' : ''}`}
                        onClick={() => setActiveTab('teams')}
                    >Plans with Teams
                    </button>
                    <button
                        type="button"
                        role="tab"
                        aria-selected={activeTab === 'without-teams'}
                        className={`plan-tab ${activeTab === 'without-teams' ? 'active' : ''}`}
                        onClick={() => setActiveTab('without-teams')}
                    >Plans without Teams
                    </button>
                    <button
                        type="button"
                        role="tab"
                        aria-selected={activeTab === 'copilot'}
                        className={`plan-tab ${activeTab === 'copilot' ? 'active' : ''}`}
                        onClick={() => setActiveTab('copilot')}
                    >Plans with Copilot
                    </button>
                </div>
            </div>
            {activeTab === 'teams' && (
              <div className="row justify-content-center g-4">
              <div className="col-12 col-md-6 col-lg-4">
                <article className="plan-card">
                  <div className="plan-card-head">
                    <h3 className="plan-card-title">Business Basic</h3>
                  </div>
                  <p className="plan-card-text">Lightweight web and mobile apps to kickstart your business</p>
                  <div className="plan-card-price" aria-label="125 rupees per user per month">
                    <span className="plan-card-currency">₹</span>
                    <strong>125</strong>
                    <span className="plan-card-unit">per user/month</span>
                  </div>
                  <p className="plan-card-note">Billed annually · GST additional</p>
                  <ul className="plan-card-features">
                    <li><Check aria-label="Check right icon" /><strong>30 GB</strong> Cloud Storage per user</li>
                    <li><Check aria-label="Check right icon" />Custom business email <br /> (@yourcompany.com)</li>
                    <li><Check aria-label="Check right icon" /><strong>100 participant</strong>  video meetings</li>
                    <li><Check aria-label="Check right icon" />Standard security &amp; admin controls</li>
                    <li><Check aria-label="Check right icon" />Full Tizzy managed setup &amp; onboarding</li>
                    <li><Check aria-label="Check right icon" />Full Tizzy managed setup &amp; onboarding</li>
                    <li><Check aria-label="Check right icon" />Full Tizzy managed setup &amp; onboarding</li>
                  </ul>
                  <a className="submit-btn" href="#consultation-form">Choose Plan</a>
                </article>
              </div>
              <div className="col-12 col-md-6 col-lg-4">
                <article className="plan-card">
                  <div className="plan-card-head">
                    <h3 className="plan-card-title">Business Standard</h3>
                  </div>
                  <p className="plan-card-text">Enhanced storage, meeting recordings, and team shared drives for growing companies.</p>
                  <div className="plan-card-price" aria-label="672 rupees per user per month">
                    <span className="plan-card-currency">₹</span>
                    <strong>672</strong>
                    <span className="plan-card-unit">per user/month</span>
                  </div>
                  <p className="plan-card-note">Billed annually · GST additional</p>
                  <ul className="plan-card-features">
                    <li><Check aria-label="Check right icon" /><strong>2 TB</strong> Pooled Cloud Storage per user</li>
                    <li><Check aria-label="Check right icon" />Custom email + Shared Drives for team</li>
                    <li><Check aria-label="Check right icon" /><strong>150 participant</strong> meetings + Cloud Recording</li>
                    <li><Check aria-label="Check right icon" />Advanced security & audit reporting</li>
                    <li><Check aria-label="Check right icon" />Free assisted domain & email migration</li>
                    <li><Check aria-label="Check right icon" />24/7 Priority Phone & WhatsApp Support</li>
                  </ul>
                  <a className="submit-btn" href="#consultation-form">Choose Plan</a>
                </article>
              </div>
              <div className="col-12 col-md-6 col-lg-4">
                <article className="plan-card">
                  <div className="plan-card-head">
                    <h3 className="plan-card-title">Business Premium</h3>
                  </div>
                  <p className="plan-card-text">Essential collaboration tools and professional email for startup teams.</p>
                  <div className="plan-card-price" aria-label="125 rupees per user per month">
                    <span className="plan-card-currency">₹</span>
                    <strong>125</strong>
                    <span className="plan-card-unit">per user/month</span>
                  </div>
                  <p className="plan-card-note">Billed annually · GST additional</p>
                  <ul className="plan-card-features">
                    <li><Check aria-label="Check right icon" /><strong>30 GB</strong> Cloud Storage per user</li>
                    <li><Check aria-label="Check right icon" />Custom business email <br /> (@yourcompany.com)</li>
                    <li><Check aria-label="Check right icon" /><strong>100 participant</strong>  video meetings</li>
                    <li><Check aria-label="Check right icon" />Standard security &amp; admin controls</li>
                    <li><Check aria-label="Check right icon" />Full Tizzy managed setup &amp; onboarding</li>
                    <li><Check aria-label="Check right icon" />Full Tizzy managed setup &amp; onboarding</li>
                    <li><Check aria-label="Check right icon" />Full Tizzy managed setup &amp; onboarding</li>
                  </ul>
                  <a className="submit-btn" href="#consultation-form">Choose Plan</a>
                </article>
              </div>
            </div>
            )}
            {activeTab === 'without-teams' && (
              <div className="row justify-content-center g-4">
              <div className="col-12 col-md-6 col-lg-3">
                <article className="plan-card">
                  <div className="plan-card-head">
                    <h3 className="plan-card-title">Business Basic (no Teams)</h3>
                  </div>
                  <p className="plan-card-text">Lightweight web and mobile apps to kickstart your business</p>
                  <div className="plan-card-price" aria-label="125 rupees per user per month">
                    <span className="plan-card-currency">₹</span>
                    <strong>125</strong>
                    <span className="plan-card-unit">per user/month</span>
                  </div>
                  <p className="plan-card-note">Billed annually · GST additional</p>
                  <ul className="plan-card-features">
                    <li><Check aria-label="Check right icon" /><strong>30 GB</strong> Cloud Storage per user</li>
                    <li><Check aria-label="Check right icon" />Custom business email <br /> (@yourcompany.com)</li>
                    <li><Check aria-label="Check right icon" /><strong>100 participant</strong>  video meetings</li>
                    <li><Check aria-label="Check right icon" />Standard security &amp; admin controls</li>
                    <li><Check aria-label="Check right icon" />Full Tizzy managed setup &amp; onboarding</li>
                    <li><Check aria-label="Check right icon" />Full Tizzy managed setup &amp; onboarding</li>
                    <li><Check aria-label="Check right icon" />Full Tizzy managed setup &amp; onboarding</li>
                  </ul>
                  <a className="submit-btn" href="#consultation-form">Choose Plan</a>
                </article>
              </div>
              <div className="col-12 col-md-6 col-lg-3">
                <article className="plan-card">
                  <div className="plan-card-head">
                    <h3 className="plan-card-title">Business Standard (no Teams)</h3>
                    
                  </div>
                  <p className="plan-card-text">Enhanced storage, meeting recordings, and team shared drives for growing companies.</p>
                  <div className="plan-card-price" aria-label="672 rupees per user per month">
                    <span className="plan-card-currency">₹</span>
                    <strong>672</strong>
                    <span className="plan-card-unit">per user/month</span>
                  </div>
                  <p className="plan-card-note">Billed annually · GST additional</p>
                  <ul className="plan-card-features">
                    <li><Check aria-label="Check right icon" /><strong>2 TB</strong> Pooled Cloud Storage per user</li>
                    <li><Check aria-label="Check right icon" />Custom email + Shared Drives for team</li>
                    <li><Check aria-label="Check right icon" /><strong>150 participant</strong> meetings + Cloud Recording</li>
                    <li><Check aria-label="Check right icon" />Advanced security & audit reporting</li>
                    <li><Check aria-label="Check right icon" />Free assisted domain & email migration</li>
                    <li><Check aria-label="Check right icon" />24/7 Priority Phone & WhatsApp Support</li>
                  </ul>
                  <a className="submit-btn" href="#consultation-form">Choose Plan</a>
                </article>
              </div>
              <div className="col-12 col-md-6 col-lg-3">
                <article className="plan-card">
                  <div className="plan-card-head">
                    <h3 className="plan-card-title">Business Premium (no Teams)</h3>
                    
                  </div>
                  <p className="plan-card-text">Enhanced storage, meeting recordings, and team shared drives for growing companies.</p>
                  <div className="plan-card-price" aria-label="672 rupees per user per month">
                    <span className="plan-card-currency">₹</span>
                    <strong>672</strong>
                    <span className="plan-card-unit">per user/month</span>
                  </div>
                  <p className="plan-card-note">Billed annually · GST additional</p>
                  <ul className="plan-card-features">
                    <li><Check aria-label="Check right icon" /><strong>2 TB</strong> Pooled Cloud Storage per user</li>
                    <li><Check aria-label="Check right icon" />Custom email + Shared Drives for team</li>
                    <li><Check aria-label="Check right icon" /><strong>150 participant</strong> meetings + Cloud Recording</li>
                    <li><Check aria-label="Check right icon" />Advanced security & audit reporting</li>
                    <li><Check aria-label="Check right icon" />Free assisted domain & email migration</li>
                    <li><Check aria-label="Check right icon" />24/7 Priority Phone & WhatsApp Support</li>
                  </ul>
                  <a className="submit-btn" href="#consultation-form">Choose Plan</a>
                </article>
              </div>
              <div className="col-12 col-md-6 col-lg-3">
                <article className="plan-card">
                  <div className="plan-card-head">
                    <h3 className="plan-card-title">Apps for business</h3>
                    
                  </div>
                  <p className="plan-card-text">Enhanced storage, meeting recordings, and team shared drives for growing companies.</p>
                  <div className="plan-card-price" aria-label="672 rupees per user per month">
                    <span className="plan-card-currency">₹</span>
                    <strong>672</strong>
                    <span className="plan-card-unit">per user/month</span>
                  </div>
                  <p className="plan-card-note">Billed annually · GST additional</p>
                  <ul className="plan-card-features">
                    <li><Check aria-label="Check right icon" /><strong>2 TB</strong> Pooled Cloud Storage per user</li>
                    <li><Check aria-label="Check right icon" />Custom email + Shared Drives for team</li>
                    <li><Check aria-label="Check right icon" /><strong>150 participant</strong> meetings + Cloud Recording</li>
                    <li><Check aria-label="Check right icon" />Advanced security & audit reporting</li>
                    <li><Check aria-label="Check right icon" />Free assisted domain & email migration</li>
                    <li><Check aria-label="Check right icon" />24/7 Priority Phone & WhatsApp Support</li>
                  </ul>
                  <a className="submit-btn" href="#consultation-form">Choose Plan</a>
                </article>
              </div>
            </div>
            )}
            {activeTab === 'copilot' && (
              <div className="row justify-content-center g-4">
                {/* With / Without Teams Tabs */}
                <div className="col-12">
                  <nav className="with-without-teams d-flex flex-column align-items-lg-end align-items-center">
                    <div className="nav nav-tabs mb-20" role="tablist">
                      <button
                        type="button"
                        className={`nav-link ${activeCopilotTab === 'with-teams' ? 'active' : ''}`}
                        role="tab"
                        aria-selected={activeCopilotTab === 'with-teams'}
                        onClick={() => setActiveCopilotTab('with-teams')}
                      >
                        With Teams
                      </button>
                      <button
                        type="button"
                        className={`nav-link ${activeCopilotTab === 'without-teams' ? 'active' : ''}`}
                        role="tab"
                        aria-selected={activeCopilotTab === 'without-teams'}
                        onClick={() => setActiveCopilotTab('without-teams')}
                      >
                        Without Teams
                      </button>
                    </div>
                  </nav>
                </div>
                {/* Copilot Tab Content */}
                {activeCopilotTab === 'with-teams' && (
                  <div className="row justify-content-center g-4">
                    <div className="col-12 col-md-6 col-lg-4">
                      <article className="plan-card">
                        <div className="plan-card-head">
                          <h3 className="plan-card-title">
                          Business Standard and Microsoft 365 Copilot Business
                          </h3>
                        </div>
                        <p className="plan-card-text">
                          Lightweight web and mobile apps to kickstart your business
                        </p>
                        <div className="plan-card-price" aria-label="125 rupees per user per month">
                          <span className="plan-card-currency">₹</span>
                          <strong>125</strong>
                          <span className="plan-card-unit">per user/month</span>
                        </div>
                        <p className="plan-card-note">
                          Billed annually · GST additional
                        </p>
                        <ul className="plan-card-features">
                          <li><Check aria-hidden="true" /><strong>30 GB</strong> Cloud Storage per user</li>
                          <li><Check aria-hidden="true" />Custom business email <br /> (@yourcompany.com)</li>
                          <li><Check aria-hidden="true" /><strong>100 participant</strong> video meetings</li>
                          <li><Check aria-hidden="true" />Standard security &amp; admin controls</li>
                          <li><Check aria-hidden="true" />Full Tizzy managed setup &amp; onboarding</li>
                          <li><Check aria-hidden="true" />Full Tizzy managed setup &amp; onboarding</li>
                          <li><Check aria-hidden="true" />Full Tizzy managed setup &amp; onboarding</li>
                        </ul>
                        <a className="submit-btn" href="#consultation-form">
                          Choose Plan
                        </a>
                      </article>
                    </div>
                    <div className="col-12 col-md-6 col-lg-4">
                      <article className="plan-card">
                        <div className="plan-card-head">
                          <h3 className="plan-card-title">
                          Business Premium and Microsoft 365 Copilot Business
                          </h3>
                        </div>
                        <p className="plan-card-text">
                          Lightweight web and mobile apps to kickstart your business
                        </p>
                        <div className="plan-card-price" aria-label="125 rupees per user per month">
                          <span className="plan-card-currency">₹</span>
                          <strong>125</strong>
                          <span className="plan-card-unit">per user/month</span>
                        </div>
                        <p className="plan-card-note">
                          Billed annually · GST additional
                        </p>
                        <ul className="plan-card-features">
                          <li><Check aria-hidden="true" /><strong>30 GB</strong> Cloud Storage per user</li>
                          <li><Check aria-hidden="true" />Custom business email <br /> (@yourcompany.com)</li>
                          <li><Check aria-hidden="true" /><strong>100 participant</strong> video meetings</li>
                          <li><Check aria-hidden="true" />Standard security &amp; admin controls</li>
                          <li><Check aria-hidden="true" />Full Tizzy managed setup &amp; onboarding</li>
                          <li><Check aria-hidden="true" />Full Tizzy managed setup &amp; onboarding</li>
                          <li><Check aria-hidden="true" />Full Tizzy managed setup &amp; onboarding</li>
                        </ul>
                        <a className="submit-btn" href="#consultation-form">
                          Choose Plan
                        </a>
                      </article>
                    </div>
                  </div>
                )}
                {/* Without Teams */}
                {activeCopilotTab === 'without-teams' && (
                  <div className="row justify-content-center g-4">
                    <div className="col-12 col-md-6 col-lg-4">
                      <article className="plan-card">
                        <div className="plan-card-head">
                          <h3 className="plan-card-title">
                          Business Standard with Copilot (no Teams)
                          </h3>
                        </div>
                        <p className="plan-card-text">
                          Lightweight web and mobile apps to kickstart your business
                        </p>
                        <div className="plan-card-price" aria-label="125 rupees per user per month">
                          <span className="plan-card-currency">₹</span>
                          <strong>125</strong>
                          <span className="plan-card-unit">per user/month</span>
                        </div>
                        <p className="plan-card-note">
                          Billed annually · GST additional
                        </p>
                        <ul className="plan-card-features">
                          <li><Check aria-hidden="true" /><strong>30 GB</strong> Cloud Storage per user</li>
                          <li><Check aria-hidden="true" />Custom business email <br /> (@yourcompany.com)</li>
                          <li><Check aria-hidden="true" /><strong>100 participant</strong> video meetings</li>
                          <li><Check aria-hidden="true" />Standard security &amp; admin controls</li>
                          <li><Check aria-hidden="true" />Full Tizzy managed setup &amp; onboarding</li>
                          <li><Check aria-hidden="true" />Full Tizzy managed setup &amp; onboarding</li>
                          <li><Check aria-hidden="true" />Full Tizzy managed setup &amp; onboarding</li>
                        </ul>
                        <a className="submit-btn" href="#consultation-form">
                          Choose Plan
                        </a>
                      </article>
                    </div>
                    <div className="col-12 col-md-6 col-lg-4">
                      <article className="plan-card">
                        <div className="plan-card-head">
                          <h3 className="plan-card-title">
                          Business Premium with Copilot (no Teams)
                          </h3>
                        </div>
                        <p className="plan-card-text">
                          Lightweight web and mobile apps to kickstart your business
                        </p>
                        <div className="plan-card-price" aria-label="125 rupees per user per month">
                          <span className="plan-card-currency">₹</span>
                          <strong>125</strong>
                          <span className="plan-card-unit">per user/month</span>
                        </div>
                        <p className="plan-card-note">
                          Billed annually · GST additional
                        </p>
                        <ul className="plan-card-features">
                          <li><Check aria-hidden="true" /><strong>30 GB</strong> Cloud Storage per user</li>
                          <li><Check aria-hidden="true" />Custom business email <br /> (@yourcompany.com)</li>
                          <li><Check aria-hidden="true" /><strong>100 participant</strong> video meetings</li>
                          <li><Check aria-hidden="true" />Standard security &amp; admin controls</li>
                          <li><Check aria-hidden="true" />Full Tizzy managed setup &amp; onboarding</li>
                          <li><Check aria-hidden="true" />Full Tizzy managed setup &amp; onboarding</li>
                          <li><Check aria-hidden="true" />Full Tizzy managed setup &amp; onboarding</li>
                        </ul>
                        <a className="submit-btn" href="#consultation-form">
                          Choose Plan
                        </a>
                      </article>
                    </div>
                  </div>
                )}
              </div>
            )}
        </div>
          <div className="row justify-content-center">
            <div className="col-12 col-md-12 col-lg-12 text-center">
              <a className="compare-features" href="/pricing" aria-label="Compare All Detailed Features & Security Controls">Compare All Detailed Features & Security Controls <ArrowUpRightIcon aria-label="arrow right icon" /></a>
            </div>
          </div>
        </div>
        <section className="partner-switch section-spacing ">
        <div className="container">
          <div className="partner-switch-banner position-relative overflow-hidden">
            <div className="partner-switch-banner-bg">
              <img src={Vector115} className="Vector-115" alt="Partner switch background" />
              <img src={Vector114} className="Vector-114" alt="Partner switch background" />
              <img src={Vector116} className="Vector-116" alt="Partner switch background" />
            </div>
            <div className="row align-items-center position-relative">
              <div className="col-lg-7 col-md-8">
                <div className="partner-switch-content">
                  <span className="workspace-eyebrow">Switch your partner</span>
                  <h2 className="partner-switch-title" id="partner-switch-title">Already using Google Workspace with another partner?</h2>
                  <p className="partner-switch-text">Move your existing Workspace to Tizzy Cloud at no extra cost. Keep your data and configurations while getting dedicated support, GST billing, and renewal monitoring.</p>
                </div>
              </div>
              <div className="col-lg-5 col-md-4">
                <div className="partner-switch-actions d-flex flex-wrap justify-content-lg-end gap-3">
                  <a className="workspace-action" href="/">Transfer to Tizzy<ArrowUpRightIcon aria-label="arrow right icon" /></a>
                </div>
              </div>
            </div>
          </div>
        </div>
        </section>
      </section>

    

    );
}

export default Plan;