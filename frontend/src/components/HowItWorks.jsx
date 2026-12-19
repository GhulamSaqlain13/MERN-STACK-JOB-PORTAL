import React from 'react';
import { LuUserPlus } from "react-icons/lu";
import { VscTasklist } from "react-icons/vsc";
import { BiSolidLike } from "react-icons/bi";

const HowItWorks = () => {
    const steps = [
        {
            number: "01",
            title: "Create an Account",
            description:
                "Sign up for free as a job seeker or employer. Set up your profile in minutes and customize it to highlight your skills.",
            icon: LuUserPlus,
        },
        {
            number: "02",
            title: "Post or Browse Jobs",
            description:
                "Employers post detailed job descriptions. Job seekers browse positions and use filters to find perfect matches.",
            icon: VscTasklist,
        },
        {
            number: "03",
            title: "Hire or Get Hired",
            description:
                "Employers shortlist and extend offers. Job seekers review and accept positions that align with their goals.",
            icon: BiSolidLike,
        },
    ];

    return (
        <section className="howItWorks">
            <div className="container">
                <div className="section-header">
                    <span className="section-label">Simple Process</span>
                    <h3>How Does It Work?</h3>
                </div>
                <div className="steps">
                    {steps.map((step, index) => {
                        const Icon = step.icon;
                        return (
                            <div className="step-card" key={index}>
                                <div className="step-header">
                                    <div className="step-icon">
                                        <Icon />
                                    </div>
                                    <span className="step-number">{step.number}</span>
                                </div>
                                <h4>{step.title}</h4>
                                <p>{step.description}</p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
