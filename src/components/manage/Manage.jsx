import './Manage.css';
import { LayersIcon, CompassIcon, HandshakeIcon } from 'lucide-react';
import { TrendingUpIcon } from 'lucide-react';
import teamMeeting from '../../assets/images/team-meeting.jpg';
function Manage() {
    return (
        <section
            className="manage section-spacing"
            id="manage"
            aria-labelledby="manage-title"
        >
            <div className="container">
                <div className="row">
                    <div className="col-lg-12 text-center">
                        <h2 className="main-title" id="managed-business-title"><span className="color-000000">A Better Way to </span><br /><span className="color-0355AC">Manage Your Business Cloud</span></h2>
                        <p className="small-text">Get more clarity, support, and guidance throughout your cloud subscription journey.</p>
                    </div>
                </div>
                <div className="row g-3 align-items-stretch mt-5">
                    <div className="col-lg-3 col-md-4 col-12 d-flex">
                        <div className="cloud-side-cards">
                            <div className="cloud-card">
                                <div className="cloud-icon">
                                <LayersIcon aria-label="layers icon" />
                                </div>
                                <h4>One Place for Cloud Solutions</h4>
                                <p>
                                    Explore business productivity solutions from
                                    Google, Microsoft, and Tizzy
                                </p>
                            </div>

                            <div className="cloud-card">
                                <div className="cloud-icon">
                                <CompassIcon aria-label="compass icon" />
                                </div>
                                <h4>Guidance That Fits Your Needs</h4>
                                <p>
                                    Get assistance selecting the right services
                                    for your business requirements.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Center Column */}
                    <div className="col-lg-6 col-md-4 col-12">
                        <div className="cloud-center-image">
                            <img src={teamMeeting} alt="Team meeting" />
                        </div>
                    </div>

                    {/* Right Column */}
                    <div className="col-lg-3 col-md-4 col-12 d-flex">
                        <div className="cloud-side-cards">
                            <div className="cloud-card">
                                <div className="cloud-icon">
                                <HandshakeIcon aria-label="handshake icon" />
                                </div>
                                <h4>Help Beyond Purchase</h4>
                                <p>
                                    Get support for relevant setup, subscription,
                                    and account-related requirements.
                                </p>
                            </div>

                            <div className="cloud-card">
                                <div className="cloud-icon">
                                <TrendingUpIcon aria-label="trending up icon" />
                                </div>
                                <h4>Support as You Grow</h4>
                                <p>
                                    Review your cloud requirements as your team
                                    and business needs evolve.
                                </p>
                            </div>
                        </div>
                    </div>

                    </div>
            </div>
        </section>
    );
}

export default Manage;