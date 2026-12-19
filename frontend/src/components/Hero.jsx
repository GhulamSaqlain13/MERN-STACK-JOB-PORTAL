import React, { useState } from 'react';
import { FiSearch, FiMapPin } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

const Hero = () => {
    const [searchKeyword, setSearchKeyword] = useState('');
    const [location, setLocation] = useState('');
    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();
        // Build query string with search parameters
        const params = new URLSearchParams();
        if (searchKeyword) params.append('keyword', searchKeyword);
        if (location) params.append('city', location);

        const queryString = params.toString();
        navigate(`/jobs${queryString ? `?${queryString}` : ''}`);
    };

    const handleTagClick = (tag) => {
        // Navigate with the tag as keyword
        navigate(`/jobs?keyword=${encodeURIComponent(tag)}`);
    };

    const popularTags = ['Remote', 'Full-time', 'Tech', 'Marketing'];

    return (
        <section className='hero'>
            {/* Status Badge */}
            <div className="badge">
                <span className="status-dot"></span>
                <span>500+ jobs available now</span>
            </div>

            {/* Main Headline */}
            <h1>
                Find your <span className="highlight">dream job</span> today
            </h1>

            {/* Subtitle */}
            <p className="subtitle">
                Connecting talent with opportunities across the nation.
                Whether you're a seasoned professional or just starting out,
                find the perfect role to advance your career.
            </p>

            {/* Search Box */}
            <form className="search-box" onSubmit={handleSearch}>
                <div className="search-field">
                    <FiSearch />
                    <input
                        type="text"
                        placeholder="Job title or keyword"
                        value={searchKeyword}
                        onChange={(e) => setSearchKeyword(e.target.value)}
                    />
                </div>
                <div className="search-field">
                    <FiMapPin />
                    <input
                        type="text"
                        placeholder="City or remote"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                    />
                </div>
                <button type="submit" className="search-btn">
                    Search Jobs
                </button>
            </form>

            {/* Popular Tags */}
            <div className="popular-tags">
                <span>Popular:</span>
                {popularTags.map((tag, index) => (
                    <span
                        key={index}
                        className="tag"
                        onClick={() => handleTagClick(tag)}
                    >
                        {tag}
                    </span>
                ))}
            </div>
        </section>
    );
};

export default Hero;
