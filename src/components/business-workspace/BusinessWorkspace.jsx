import './BusinessWorkspace.css';
import { ArrowUpRightIcon, CircleCheck, CaptionsOff } from 'lucide-react';

function BusinessWorkspace() {
    return (
        <section className="better-workspace section-spacing" aria-labelledby="better-workspace-title">
            <div className="better-workspace-banner">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-xs-7 col-lg-9 col-sm-12 col-md-12  text-center">
                        <h2 className="better-workspace-title" id="better-workspace-title">Give Your Team a Better Way to Work</h2>
                        <p className="better-workspace-text">Set up professional business email and powerful collaboration tools with Tizzy Cloud today. Get complimentary onboarding and dedicated 24/7 engineer assistance.</p>
                        <div className="d-flex justify-content-center flex-wrap gap-3">
                            <a className="workspace-action" href="#consultation-form">Get Started Now <ArrowUpRightIcon aria-label="Arrow up right icon" /></a>
                        </div>
                        </div>
                    </div>
                    <div className="better-notes">
                        <div className="row justify-content-center text-center">
                            <div className="col-xs-8 col-md-12 col-12">
                                <span className="workspace-benefit"><span className="workspace-benefit-icon" aria-hidden="true"><CircleCheck  aria-label="Clock 4 icon" /></span>Prefer to talk first? Call +91 1800-705-874 or email at support@tizzycloud.com</span>
                            </div>
                            <div className="col-xs-4 col-md-12 col-12">
                                <span className="workspace-benefit"><span className="workspace-benefit-icon" aria-hidden="true"><CaptionsOff  aria-label="Clock 4 icon" /></span>Zero setup fees</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            </section>
    );
}

export default BusinessWorkspace;