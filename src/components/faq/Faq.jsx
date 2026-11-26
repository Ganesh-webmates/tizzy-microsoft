
import React from "react";
import "./Faq.css";

const faqData = [
    {
        question: "What is the difference between Google Workspace plans?",
        answer: "Starter includes 30 GB storage and 100-participant meetings. Standard adds 2 TB pooled storage, shared drives, and meeting recording. Business Plus adds 5 TB, Google Vault, 500-participant meetings, and advanced device management."
    },
    {
        question: "Can I use my existing business domain?",
        answer: "Yes. Keep the domain you already own. Tizzy connects it to Google Workspace, verifies the DNS records, and sets up addresses such as name@yourcompany.com."
    },
    {
        question: "Can I migrate my existing email to Google Workspace?",
        answer: "Yes. Mail, contacts, and calendars move from your current provider with zero email downtime, so your team keeps working while the migration runs."
    },
    {
        question: "How long does setup take?",
        answer: "Most businesses are ready in 2–4 hours. Domain connection, user setup, and DNS checks are handled for you."
    },
    {
        question: "Can I upgrade my plan later?",
        answer: "Yes. Add users or move to a higher plan whenever you need more storage, larger meetings, or stronger admin controls. Tizzy handles the license change and billing."
    }
];

function Faq() {
    return (
        <section className="faq-section section-spacing" id="faqs" aria-labelledby="faqs-title">
            <div className="container">

                <div className="row">
                    <div className="col-lg-12 text-center">
                        
                        <h2 className="main-title color-000000" id="faqs-title">
                            Frequently Asked Questions
                        </h2>

                        <p className="small-text">
                            Everything you need to know about Google Workspace licensing
                            and Tizzy's managed services.
                        </p>
                    </div>
                </div>

                <div className="row justify-content-center">
                    <div className="col-lg-10">

                        <div className="accordion faq-list" id="faq-accordion">

                            {faqData.map((faq, index) => (
                                <div className="accordion-item" key={index}>

                                    <h3 className="accordion-header" id={`faq-heading-${index}`}>
                                        <button
                                            className={`accordion-button ${index === 0 ? "" : "collapsed"}`}
                                            type="button"
                                            data-bs-toggle="collapse"
                                            data-bs-target={`#faq-${index}`}
                                            aria-expanded={index === 0 ? "true" : "false"}
                                            aria-controls={`faq-${index}`}
                                        >
                                            {faq.question}
                                        </button>
                                    </h3>

                                    <div
                                        id={`faq-${index}`}
                                        className={`accordion-collapse collapse ${index === 0 ? "show" : ""}`}
                                        aria-labelledby={`faq-heading-${index}`}
                                        data-bs-parent="#faq-accordion"
                                    >
                                        <div className="accordion-body">
                                            {faq.answer}
                                        </div>
                                    </div>

                                </div>
                            ))}

                        </div>

                    </div>
                </div>

            </div>
        </section>
    );
}

export default Faq;
