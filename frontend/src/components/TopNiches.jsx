import React from 'react';
import { Link } from 'react-router-dom';
import {
    FiCode,
    FiGlobe,
    FiDatabase,
    FiCloud,
    FiSettings,
    FiSmartphone,
    FiArrowRight,
    FiArrowUpRight
} from 'react-icons/fi';

const TopNiches = () => {
    const services = [
        {
            id: 1,
            service: "Software Development",
            description:
                "Build, maintain, and upgrade applications with innovative solutions meeting the highest quality standards.",
            icon: FiCode,
        },
        {
            id: 2,
            service: "Web Development",
            description:
                "Front-end to back-end integration, delivering responsive and user-friendly websites.",
            icon: FiGlobe,
        },
        {
            id: 3,
            service: "Data Science",
            description:
                "Analyze complex data to provide actionable insights and data-driven solutions.",
            icon: FiDatabase,
        },
        {
            id: 4,
            service: "Cloud Computing",
            description:
                "Manage, store, and process data with scalable and flexible cloud solutions.",
            icon: FiCloud,
        },
        {
            id: 5,
            service: "DevOps",
            description:
                "Streamline development and operations, enhancing deployment efficiency.",
            icon: FiSettings,
        },
        {
            id: 6,
            service: "Mobile App Development",
            description:
                "iOS and Android apps with intuitive and engaging mobile experiences.",
            icon: FiSmartphone,
        },
    ];

    return (
        <section className="services">
            <div className="section-header">
                <div>
                    <span className="section-label">Popular Categories</span>
                    <h3>Top Niches</h3>
                </div>
                <Link to="/jobs" className="view-all">
                    View All Jobs
                    <FiArrowRight />
                </Link>
            </div>
            <div className="grid">
                {services.map((element) => {
                    const Icon = element.icon;
                    return (
                        <div className="card" key={element.id}>
                            <div className="card-header">
                                <div className="card-icon">
                                    <Icon />
                                </div>
                                <Link to="/jobs" className="card-action">
                                    <FiArrowUpRight />
                                </Link>
                            </div>
                            <h4>{element.service}</h4>
                            <p>{element.description}</p>
                        </div>
                    );
                })}
            </div>
        </section>
    );
};

export default TopNiches;
