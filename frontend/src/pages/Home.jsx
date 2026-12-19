import React from 'react';
import Hero from './../components/Hero';
import FeaturesBanner from './../components/FeaturesBanner';
import TopNiches from './../components/TopNiches';
import FeaturedJobs from './../components/FeaturedJobs';
import HowItWorks from './../components/HowItWorks';
import FAQ from './../components/FAQ';

const Home = () => {
    return (
        <>
            <Hero />
            <FeaturesBanner />
            <TopNiches />
            <FeaturedJobs />
            <HowItWorks />
            <FAQ />
        </>
    );
};

export default Home;
