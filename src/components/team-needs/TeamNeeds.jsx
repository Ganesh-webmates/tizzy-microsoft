import React, { useState } from 'react';
import './TeamNeeds.css';
function TeamNeeds() {
    const [activeTab, setActiveTab] = useState('create');
    return (
        <section
            className="team-needs section-spacing"
            id="features"
            aria-labelledby="team-needs-title"
        >
            <div className="container">
                {/* Section Heading */}
                <div className="row">
                    <div className="col-lg-12 text-center">
                        <h2 className="main-title" id="team-needs-title">
                            <span className="color-000000">
                                One Workspace. Every Tool Your
                            </span>
                            <br />
                            <span className="color-0355AC">
                                Team Needs
                            </span>
                        </h2>
                        <p className="small-text">
                            Click below to explore the full Google Workspace product experience.
                        </p>
                    </div>
                </div>
                {/* React Tabs Navigation */}
                <div className="row">
                    <div className="col-12">
                        <ul className="nav nav-pills team-tabs justify-content-center flex-wrap gap-2" role="tablist">
                            <li className="nav-item" role="presentation">
                                <button
                                    className={`nav-link ${activeTab === 'create' ? 'active' : ''}`}
                                    id="create-tab"
                                    type="button"
                                    role="tab"
                                    aria-controls="create-pane"
                                    aria-selected={activeTab === 'create'}
                                    onClick={() => setActiveTab('create')}
                                >
                                    Create
                                </button>
                            </li>
                            <li className="nav-item" role="presentation">
                                <button
                                    className={`nav-link ${activeTab === 'connect' ? 'active' : ''}`}
                                    id="connect-tab"
                                    type="button"
                                    role="tab"
                                    aria-controls="connect-pane"
                                    aria-selected={activeTab === 'connect'}
                                    onClick={() => setActiveTab('connect')}
                                >
                                    Connect
                                </button>
                            </li>
                            <li className="nav-item" role="presentation">
                                <button
                                    className={`nav-link ${activeTab === 'protect' ? 'active' : ''}`}
                                    id="protect-tab"
                                    type="button"
                                    role="tab"
                                    aria-controls="protect-pane"
                                    aria-selected={activeTab === 'protect'}
                                    onClick={() => setActiveTab('protect')}
                                >
                                    Protect
                                </button>
                            </li>
                        </ul>
                    </div>
                </div>
                {/* React Tabs Content */}
                <div className="row justify-content-center">
                    <div className="col-12 col-md-10 col-xl-9">
                        <div className="team-window">
                            <div className="tab-content">
                                {/* CREATE TAB */}
                                {activeTab === 'create' && (
                                    <div
                                        className="tab-pane fade show active"
                                        id="create-pane"
                                        role="tabpanel"
                                        aria-labelledby="create-tab"
                                        tabIndex="0"
                                    >
                                        <div className="team-window-body">
                                            a
                                        </div>
                                    </div>
                                )}
                                {/* CONNECT TAB */}
                                {activeTab === 'connect' && (
                                    <div
                                        className="tab-pane fade show active"
                                        id="connect-pane"
                                        role="tabpanel"
                                        aria-labelledby="connect-tab"
                                        tabIndex="0"
                                    >
                                        <div className="team-window-body">
                                            b
                                        </div>
                                    </div>
                                )}
                                {/* PROTECT TAB */}
                                {activeTab === 'protect' && (
                                    <div
                                        className="tab-pane fade show active"
                                        id="protect-pane"
                                        role="tabpanel"
                                        aria-labelledby="protect-tab"
                                        tabIndex="0"
                                    >
                                        <div className="team-window-body">
                                            c
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
export default TeamNeeds;
