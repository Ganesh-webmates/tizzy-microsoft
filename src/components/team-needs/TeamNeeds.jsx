import React, { useState } from 'react';
import './TeamNeeds.css';
import wordIcon from '../../assets/images/workspace-tools/Word.png';
import excelIcon from '../../assets/images/workspace-tools/Excel.png';
import powerpoint from '../../assets/images/workspace-tools/PowerPoint.png';
import Loop from '../../assets/images/workspace-tools/Loop.png';
import Clipchamp from '../../assets/images/workspace-tools/Clipchamp.png';
import Editor from '../../assets/images/workspace-tools/Editor.png';
import Teams from '../../assets/images/workspace-tools/Teams.png';
import OneDrive from '../../assets/images/workspace-tools/OneDrive.png';
import SharePoint from '../../assets/images/workspace-tools/SharePoint.png';
import Outlook from '../../assets/images/workspace-tools/Outlook.png';
import Exchange from '../../assets/images/workspace-tools/Exchange.png';
import Defender from '../../assets/images/workspace-tools/Defender.png';
import Intune from '../../assets/images/workspace-tools/Intune.png';
import EntraID from '../../assets/images/workspace-tools/EntraID.png';
import Purview from '../../assets/images/workspace-tools/Purview.png';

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
                    <div className="col-12 col-md-10 col-xl-10">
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
                                            <div className="row g-3">
                                                <div className="col-lg-4 col-md-6 col-12">
                                                    <div className="workspace-app-card">
                                                        <div className="app-icon word-icon">
                                                            <img src={wordIcon} alt="Word" />
                                                        </div>
                                                        <h3>Word</h3>
                                                        <p>
                                                            Create professional documents and collaborate
                                                            on your content.
                                                        </p>
                                                    </div>
                                                </div>

                                                <div className="col-lg-4 col-md-6 col-12">
                                                    <div className="workspace-app-card">
                                                        <div className="app-icon excel-icon">
                                                            <img src={excelIcon} alt="Excel" />
                                                        </div>
                                                        <h3>Excel</h3>
                                                        <p>
                                                            Organise data, analyse information, and turn
                                                            numbers into insights.
                                                        </p>
                                                    </div>
                                                </div>

                                                <div className="col-lg-4 col-md-6 col-12">
                                                    <div className="workspace-app-card">
                                                        <div className="app-icon powerpoint-icon">
                                                            <img src={powerpoint} alt="PowerPoint" />
                                                        </div>
                                                        <h3>PowerPoint</h3>
                                                        <p>
                                                            Build polished presentations to share your ideas
                                                            with confidence.
                                                        </p>
                                                    </div>
                                                </div>

                                                <div className="col-lg-4 col-md-6 col-12">
                                                    <div className="workspace-app-card">
                                                        <div className="app-icon word-icon">
                                                            <img src={Clipchamp} alt="Clipchamp" />
                                                        </div>
                                                        <h3>Microsoft Clipchamp</h3>
                                                        <p>Create and edit videos with simple tools, where included or available.</p>
                                                    </div>
                                                </div>

                                                <div className="col-lg-4 col-md-6 col-12">
                                                    <div className="workspace-app-card">
                                                        <div className="app-icon excel-icon">
                                                            <img src={Loop} alt="Loop" />
                                                        </div>
                                                        <h3>Microsoft Loop</h3>
                                                        <p>Bring project content and team collaboration together in shared workspaces.</p>
                                                    </div>
                                                </div>

                                                <div className="col-lg-4 col-md-6 col-12">
                                                    <div className="workspace-app-card">
                                                        <div className="app-icon powerpoint-icon">
                                                            <img src={Editor} alt="Editor" />
                                                        </div>
                                                        <h3>Microsoft Editor</h3>
                                                        <p>Improve clarity, spelling, and writing style with supported editing features.</p>
                                                    </div>
                                                </div>

                                            </div>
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
                                            <div className="row g-3">
                                                <div className="col-lg-4 col-md-6 col-12">
                                                    <div className="workspace-app-card">
                                                        <div className="app-icon word-icon">
                                                            <img src={Teams} alt="Teams" />
                                                        </div>
                                                        <h3>Microsoft Teams</h3>
                                                        <p>Meet, chat, call, and collaborate with your colleagues.</p>
                                                    </div>
                                                </div>

                                                <div className="col-lg-4 col-md-6 col-12">
                                                    <div className="workspace-app-card">
                                                        <div className="app-icon excel-icon">
                                                            <img src={OneDrive} alt="OneDrive" />
                                                        </div>
                                                        <h3>OneDrive</h3>
                                                        <p>Store, access, and share files across your supported devices.</p>
                                                    </div>
                                                </div>

                                                <div className="col-lg-4 col-md-6 col-12">
                                                    <div className="workspace-app-card">
                                                        <div className="app-icon powerpoint-icon">
                                                            <img src={SharePoint} alt="SharePoint" />
                                                        </div>
                                                        <h3>SharePoint</h3>
                                                        <p>Create team sites to share information, files, and resources.</p>
                                                    </div>
                                                </div>

                                                <div className="col-lg-4 col-md-6 col-12">
                                                    <div className="workspace-app-card">
                                                        <div className="app-icon word-icon">
                                                            <img src={Outlook} alt="Outlook" />
                                                        </div>
                                                        <h3>Outlook</h3>
                                                        <p>Manage business email, calendars, tasks, and contacts.</p>
                                                    </div>
                                                </div>

                                                <div className="col-lg-4 col-md-6 col-12">
                                                    <div className="workspace-app-card">
                                                        <div className="app-icon excel-icon">
                                                            <img src={Exchange} alt="Exchange" />
                                                        </div>
                                                        <h3>Exchange</h3>
                                                        <p>Support business email and calendar services with Exchange.</p>
                                                    </div>
                                                </div>

                                            </div>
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
                                        <div className="row g-3">
                                            <div className="col-lg-4 col-md-6 col-12">
                                                <div className="workspace-app-card">
                                                    <div className="app-icon word-icon">
                                                        <img src={Defender} alt="Word" />
                                                    </div>
                                                    <h3>Microsoft Defender</h3>
                                                    <p>Help protect business devices against malware, threats, and cyberattacks where included.</p>
                                                </div>
                                            </div>

                                            <div className="col-lg-4 col-md-6 col-12">
                                                <div className="workspace-app-card">
                                                    <div className="app-icon excel-icon">
                                                        <img src={Intune} alt="Intune" />
                                                    </div>
                                                    <h3>Microsoft Intune</h3>
                                                    <p>Manage devices and apply security policies with eligible subscriptions.</p>
                                                </div>
                                            </div>

                                            <div className="col-lg-4 col-md-6 col-12">
                                                <div className="workspace-app-card">
                                                    <div className="app-icon powerpoint-icon">
                                                        <img src={EntraID} alt="EntraID" />
                                                    </div>
                                                    <h3>Microsoft Entra ID</h3>
                                                    <p>Manage identities and access to supported business resources.</p>
                                                </div>
                                            </div>

                                            <div className="col-lg-4 col-md-6 col-12">
                                                <div className="workspace-app-card">
                                                    <div className="app-icon word-icon">
                                                        <img src={Purview} alt="PurView" />
                                                    </div>
                                                    <h3>Microsoft Purview</h3>
                                                    <p>Explore data governance and information protection capabilities available with eligible plans.</p>
                                                </div>
                                            </div>

                                            <div className="col-lg-4 col-md-6 col-12">
                                                <div className="workspace-app-card">
                                                    <div className="app-icon excel-icon">
                                                        <img src={Defender} alt="Defender" />
                                                    </div>
                                                    <h3>Microsoft Defender</h3>
                                                    <p>Help protect business email and collaboration tools against supported threats where included.</p>
                                                </div>
                                            </div>

                                                

                                            </div>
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