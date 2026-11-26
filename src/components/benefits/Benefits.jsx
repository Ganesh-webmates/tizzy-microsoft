import './Benefits.css';
import {UsersIcon, LaptopIcon, ShieldCheckIcon, TrendingUpIcon, ClockIcon, SlidersHorizontalIcon } from 'lucide-react';
function Benefits() {

const benefitsData = [
    {
        icon: UsersIcon,
        bgIcon: UsersIcon,
        title: "Better Team Collaboration",
        description: "Bring communication, meetings, and shared work together with connected Microsoft 365 tools."
    },
    {
        icon: LaptopIcon,
        bgIcon: LaptopIcon,
        title: "Work from Anywhere",
        description: "Access supported applications and Files across compatible devices, whether in the office or remotely."
    },
    {
        icon: ShieldCheckIcon,
        bgIcon: ShieldCheckIcon,
        title: "Business Data Protection",
        description: "Support your security strategy with protection and access-control features available in your chosen plan."
    },
    {
        icon: TrendingUpIcon,
        bgIcon: UsersIcon,
        title: "Room to Grow",
        description: "Choose subscription options that can adapt as your team, workflows, and business needs evolve."
    },
    {
        icon: ClockIcon,
        bgIcon: ClockIcon,
        title: "Improved Productivity",
        description: "Create documents, manage information, and coordinate everyday work with familiar productivity applications."
    },
    {
        icon: SlidersHorizontalIcon,
        bgIcon: ShieldCheckIcon,
        title: "Simplified IT Management",
        description: "Manage users, subscriptions, and eligible administrative controls from supported management tools."
    }
];

    return (
        <section
            className="benefits section-spacing"
            id="benefits"
            aria-labelledby="benefits-title"
        >
            <div className="container">
                <div className="row">
                    <div className="col-lg-12 text-center">
                        <h2 className="main-title" id="managed-business-title"><span className="color-000000">Core Business Benefits of  </span><br /><span className="color-0355AC">Microsoft 365</span></h2>
                        <p className="small-text">Help your team work smarter, collaborate seamlessly, and manage business tasks with connected productivity tools.</p>
                    </div>
                </div>
                
                <div className="row g-3 mt-5">

                {benefitsData.map((item, index) => {
                    const Icon = item.icon;
                    const BgIcon = item.bgIcon;

                    return (
                        <div className="col-lg-4 col-md-6 col-12" key={index}>
                            <div className="benefit-card">

                                {/* Icon */}
                                <div className="benefit-icon">
                                    <Icon size={23} aria-hidden="true" />
                                </div>

                                {/* Content */}
                                <div className="benefit-content">
                                    <h4>{item.title}</h4>
                                    <p>{item.description}</p>
                                </div>

                                {/* Background Icon */}
                                <div className="benefit-bg-icon">
                                    <BgIcon size={90} aria-hidden="true" />
                                </div>

                            </div>
                        </div>
                    );
                })}

                </div>

            </div>
        </section>
    );
}
export default Benefits;