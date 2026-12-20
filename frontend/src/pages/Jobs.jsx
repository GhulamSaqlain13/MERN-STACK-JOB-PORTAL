import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useToast } from "../context/ToastContext";
import { clearAllJobErrors, fetchJobs } from "../store/slices/jobSlice";
import { JobCardSkeletonGrid } from "../components/skeletons/JobCardSkeleton";
import { FiSearch, FiMapPin, FiBookmark, FiX, FiFilter, FiArrowRight } from "react-icons/fi";
import { Link, useSearchParams } from "react-router-dom";

const Jobs = () => {
    const [searchParams] = useSearchParams();
    const initialKeyword = searchParams.get('keyword') || '';
    const initialCity = searchParams.get('city') || '';

    const [city, setCity] = useState(initialCity);
    const [selectedCity, setSelectedCity] = useState(initialCity);
    const [selectedNiches, setSelectedNiches] = useState(new Set());
    const [searchKeyword, setSearchKeyword] = useState(initialKeyword);
    const [sortBy, setSortBy] = useState("new");
    const [showFilters, setShowFilters] = useState(false);
    const [citySearch, setCitySearch] = useState("");

    const { jobs, loading, error } = useSelector(state => state.jobs);
    const dispatch = useDispatch();
    const toast = useToast();

    const cities = [
        "Karachi", "Lahore", "Islamabad", "Rawalpindi", "Faisalabad",
        "Multan", "Hyderabad", "Quetta", "Peshawar", "Sialkot",
        "Gujranwala", "Sargodha", "Bahawalpur", "Sukkur", "Mardan"
    ];

    const nichesArray = [
        "Software Development", "Web Development", "Cybersecurity",
        "Data Science", "Artificial Intelligence", "Cloud Computing",
        "DevOps", "Mobile App Development", "UI/UX Design",
        "Machine Learning", "Database Administration", "IT Consulting"
    ];

    useEffect(() => {
        if (error) {
            toast.error(error);
            dispatch(clearAllJobErrors());
        }
        dispatch(fetchJobs(city, Array.from(selectedNiches).join(','), searchKeyword));
    }, [dispatch, error]);

    useEffect(() => {
        dispatch(fetchJobs(city, Array.from(selectedNiches).join(','), searchKeyword));
    }, [city, selectedNiches]);

    const handleSearch = (e) => {
        e.preventDefault();
        dispatch(fetchJobs(city, Array.from(selectedNiches).join(','), searchKeyword));
    };

    const handleCityChange = (selectedCity) => {
        setCity(selectedCity);
        setSelectedCity(selectedCity);
    };

    const handleNicheToggle = (niche) => {
        const newNiches = new Set(selectedNiches);
        if (newNiches.has(niche)) {
            newNiches.delete(niche);
        } else {
            newNiches.add(niche);
        }
        setSelectedNiches(newNiches);
    };

    const clearCity = () => {
        setCity("");
        setSelectedCity("");
    };

    const clearNiches = () => {
        setSelectedNiches(new Set());
    };

    const removeFilter = (type, value) => {
        if (type === 'city') {
            clearCity();
        } else if (type === 'keyword') {
            setSearchKeyword("");
            dispatch(fetchJobs(city, Array.from(selectedNiches).join(','), ""));
        } else if (type.startsWith('niche:')) {
            const newNiches = new Set(selectedNiches);
            newNiches.delete(value);
            setSelectedNiches(newNiches);
        }
    };

    // Filter and sort jobs
    const filteredJobs = jobs?.filter(job => {
        const matchesKeyword = !searchKeyword ||
            job.title.toLowerCase().includes(searchKeyword.toLowerCase()) ||
            job.companyName.toLowerCase().includes(searchKeyword.toLowerCase());
        const matchesCity = !city || job.location.toLowerCase().includes(city.toLowerCase());
        return matchesKeyword && matchesCity;
    }) || [];

    const sortedJobs = [...filteredJobs].sort((a, b) => {
        if (sortBy === "new") return new Date(b.jobPostedOn) - new Date(a.jobPostedOn);
        if (sortBy === "high") return b.salary - a.salary;
        if (sortBy === "low") return a.salary - b.salary;
        return 0;
    });

    const filteredCities = cities.filter(c =>
        c.toLowerCase().includes(citySearch.toLowerCase())
    );

    // Active filters for display
    const activeFilters = [];
    if (searchKeyword) activeFilters.push({ type: 'keyword', label: `"${searchKeyword}"`, value: searchKeyword });
    if (city) activeFilters.push({ type: 'city', label: city, value: city });
    selectedNiches.forEach(n => activeFilters.push({ type: `niche:${n}`, label: n, value: n }));

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        const now = new Date();
        const diffDays = Math.floor((now - date) / (1000 * 60 * 60 * 24));
        if (diffDays === 0) return "Today";
        if (diffDays === 1) return "Yesterday";
        if (diffDays < 7) return `${diffDays} days ago`;
        if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
        return `${Math.floor(diffDays / 30)} months ago`;
    };

    return (
        <div className="jobs-page">
            <div className="jobs-container">
                {/* Hero Section */}
                <section className="jobs-hero">
                    <h1>Find your <span>perfect role</span></h1>
                    <p>Browse {jobs?.length || 0} open positions across top companies</p>

                    <form className="jobs-search" onSubmit={handleSearch}>
                        <div className="search-control">
                            <FiSearch size={20} />
                            <input
                                type="text"
                                placeholder="Job title or keyword"
                                value={searchKeyword}
                                onChange={(e) => setSearchKeyword(e.target.value)}
                            />
                        </div>
                        <div className="search-control city">
                            <FiMapPin size={20} />
                            <select value={city} onChange={(e) => handleCityChange(e.target.value)}>
                                <option value="">All cities</option>
                                {cities.map((c, i) => (
                                    <option key={i} value={c}>{c}</option>
                                ))}
                            </select>
                        </div>
                        <button type="submit" className="search-primary">
                            Search
                        </button>
                    </form>
                </section>

                {/* Main Layout */}
                <div className="jobs-layout">
                    {/* Filters Sidebar */}
                    <aside className={`jobs-filters ${showFilters ? 'open' : ''}`}>
                        {/* City Filter */}
                        <div className="filter-panel">
                            <div className="panel-head">
                                <h2>City</h2>
                                {city && <button className="clear-btn" onClick={clearCity}>Clear</button>}
                            </div>
                            <input
                                type="text"
                                className="city-search"
                                placeholder="Search cities..."
                                value={citySearch}
                                onChange={(e) => setCitySearch(e.target.value)}
                            />
                            <div className="city-chips">
                                {filteredCities.map((c, i) => (
                                    <div className="chip" key={i}>
                                        <input
                                            type="radio"
                                            id={`city-${c}`}
                                            name="city"
                                            value={c}
                                            checked={selectedCity === c}
                                            onChange={() => handleCityChange(c)}
                                        />
                                        <label htmlFor={`city-${c}`}>{c}</label>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Niche Filter */}
                        <div className="filter-panel">
                            <div className="panel-head">
                                <h2>Categories</h2>
                                {selectedNiches.size > 0 && (
                                    <button className="clear-btn" onClick={clearNiches}>Clear</button>
                                )}
                            </div>
                            <div className="niche-list">
                                {nichesArray.map((niche, i) => (
                                    <label className="niche-opt" key={i}>
                                        <input
                                            type="checkbox"
                                            checked={selectedNiches.has(niche)}
                                            onChange={() => handleNicheToggle(niche)}
                                        />
                                        <span>{niche}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Promo Card */}
                        <div className="promo-card">
                            <h3>Looking to hire?</h3>
                            <p>Post your job and reach thousands of qualified candidates.</p>
                            <Link to="/register" className="promo-btn">
                                Post a job <FiArrowRight size={16} />
                            </Link>
                            <div className="promo-circle"></div>
                        </div>
                    </aside>

                    {/* Results */}
                    <div className="jobs-results">
                        {/* Results Bar */}
                        <div className="results-bar">
                            <div className="results-count">
                                <strong>{sortedJobs.length}</strong> jobs found
                            </div>
                            <div className="results-actions">
                                <button
                                    className="toggle-filters"
                                    onClick={() => setShowFilters(!showFilters)}
                                >
                                    <FiFilter size={18} />
                                    Filters
                                </button>
                                <div className="sort-control">
                                    <span>Sort:</span>
                                    <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                                        <option value="new">Newest</option>
                                        <option value="high">Highest salary</option>
                                        <option value="low">Lowest salary</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        {/* Active Filters */}
                        {activeFilters.length > 0 && (
                            <div className="active-filters">
                                {activeFilters.map((filter, i) => (
                                    <button
                                        key={i}
                                        className="filter-tag"
                                        onClick={() => removeFilter(filter.type, filter.value)}
                                    >
                                        {filter.label}
                                        <FiX size={14} />
                                    </button>
                                ))}
                            </div>
                        )}

                        {/* Jobs Grid */}
                        {loading ? (
                            <JobCardSkeletonGrid count={6} />
                        ) : (
                        <div className="jobs-grid">
                            {sortedJobs.length > 0 ? (
                                sortedJobs.map((job) => (
                                    <article className="job-card" key={job._id}>
                                        <div className="job-top">
                                            <span className="job-logo">
                                                {job.companyName?.charAt(0) || 'C'}
                                            </span>
                                            <div className="job-info">
                                                <h3>{job.title}</h3>
                                                <p className="job-company">{job.companyName}</p>
                                            </div>
                                            <button className="job-save" aria-label="Save job">
                                                <FiBookmark size={18} />
                                            </button>
                                        </div>

                                        <div className="job-meta">
                                            <span className={`job-pill ${job.hiringMultipleCandidates === "Yes" ? 'hot' : 'one'}`}>
                                                {job.hiringMultipleCandidates === "Yes" ? "Hiring multiple" : "Hiring"}
                                            </span>
                                            <span className="job-pill">
                                                <FiMapPin size={14} />
                                                {job.location}
                                            </span>
                                            {job.jobType && (
                                                <span className="job-pill">{job.jobType}</span>
                                            )}
                                        </div>

                                        <div className="job-foot">
                                            <div className="job-salary">
                                                Rs. {job.salary?.toLocaleString()}
                                                <small>per month · {formatDate(job.jobPostedOn)}</small>
                                            </div>
                                            <Link
                                                to={`/post/application/${job._id}`}
                                                className="job-apply"
                                                onClick={() => window.scrollTo(0, 0)}
                                            >
                                                Apply now
                                            </Link>
                                        </div>
                                    </article>
                                ))
                            ) : (
                                <div className="no-jobs">
                                    <h3>No jobs found</h3>
                                    <p>Try adjusting your filters or search terms</p>
                                </div>
                            )}
                        </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Jobs;
