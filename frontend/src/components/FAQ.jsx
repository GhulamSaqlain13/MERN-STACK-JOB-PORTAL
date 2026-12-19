import React, { useState } from "react";
import { FiPlus } from "react-icons/fi";

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState(null);

    const faqs = [
        {
            question: "Is Niche Nest free for job seekers?",
            answer: "Yes. Creating a profile, browsing jobs and applying are completely free for job seekers. We believe everyone deserves access to great opportunities."
        },
        {
            question: "How do I post a job as an employer?",
            answer: "Create an employer account, complete your company profile, then choose \"Post a job\" and pick the niche your role belongs to. Your listing goes live immediately."
        },
        {
            question: "Can I filter jobs by location and work type?",
            answer: "Yes. Filter by niche, city, remote or on-site, and job type such as full-time, part-time, contract or internship to find the perfect match."
        },
        {
            question: "How will I know when an employer responds?",
            answer: "You get a notification and an email whenever an employer views your application, shortlists you or sends an offer."
        },
        {
            question: "How many niches can I select as a job seeker?",
            answer: "You can select up to three niches that match your skills and interests. This helps us send you the most relevant job alerts."
        },
        {
            question: "Can employers see my resume before I apply?",
            answer: "Only if you make your profile public. By default, your resume is shared only when you apply to a specific job."
        }
    ];

    const toggleFaq = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="faq-section">
            <div className="faq-container">
                <div className="faq-header">
                    <span className="faq-eyebrow">FAQ</span>
                    <h2>Questions, answered</h2>
                </div>

                <div className="faq-list">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className={`faq-item ${openIndex === index ? "open" : ""}`}
                        >
                            <button
                                className="faq-question"
                                onClick={() => toggleFaq(index)}
                                aria-expanded={openIndex === index}
                            >
                                <span>{faq.question}</span>
                                <span className="faq-icon">
                                    <FiPlus size={20} />
                                </span>
                            </button>
                            <div className="faq-answer">
                                <p>{faq.answer}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQ;
