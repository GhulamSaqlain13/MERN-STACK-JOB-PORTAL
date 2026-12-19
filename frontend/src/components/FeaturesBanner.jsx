import React from 'react';
import { FiCheckCircle, FiUsers, FiTrendingUp } from 'react-icons/fi';

const FeaturesBanner = () => {
    const features = [
        {
            icon: FiCheckCircle,
            title: "Verified Employers",
            description: "All job postings are verified to ensure legitimate opportunities for job seekers."
        },
        {
            icon: FiUsers,
            title: "10K+ Active Users",
            description: "Join thousands of professionals who have found their perfect job match."
        },
        {
            icon: FiTrendingUp,
            title: "Career Growth",
            description: "Access resources and opportunities to advance your professional journey."
        }
    ];

    return (
        <section className="features-banner">
            <div className="banner-content">
                {features.map((feature, index) => {
                    const Icon = feature.icon;
                    return (
                        <div className="feature-item" key={index}>
                            <div className="feature-icon">
                                <Icon />
                            </div>
                            <div className="feature-text">
                                <h4>{feature.title}</h4>
                                <p>{feature.description}</p>
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
};

export default FeaturesBanner;
