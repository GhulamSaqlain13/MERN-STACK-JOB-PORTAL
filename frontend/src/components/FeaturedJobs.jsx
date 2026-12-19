import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchJobs, clearAllJobErrors } from '../store/slices/jobSlice';
import { useToast } from '../context/ToastContext';
import { FiArrowRight, FiMapPin, FiBriefcase } from 'react-icons/fi';

const FeaturedJobs = () => {
    const dispatch = useDispatch();
    const { jobs, loading, error } = useSelector((state) => state.jobs);
    const toast = useToast();

    useEffect(() => {
        if (error) {
            toast.error(error);
            dispatch(clearAllJobErrors());
        }
        dispatch(fetchJobs('', '', ''));
    }, [dispatch]);

    // Show only first 6 jobs as featured
    const featuredJobs = jobs?.slice(0, 6) || [];

    if (loading) {
        return (
            <section className="featured-jobs">
                <div className="container">
                    <div className="section-header">
                        <div>
                            <span className="section-label">Opportunities</span>
                            <h3>Featured Jobs</h3>
                        </div>
                    </div>
                    <div className="loading-state">
                        <p>Loading jobs...</p>
                    </div>
                </div>
            </section>
        );
    }

    if (featuredJobs.length === 0) {
        return null;
    }

    return (
        <section className="featured-jobs">
            <div className="container">
                <div className="section-header">
                    <div>
                        <span className="section-label">Opportunities</span>
                        <h3>Featured Jobs</h3>
                    </div>
                    <Link to="/jobs" className="view-all">
                        View All Jobs
                        <FiArrowRight />
                    </Link>
                </div>

                <div className="jobs-grid">
                    {featuredJobs.map((job) => (
                        <div className="job-card" key={job._id}>
                            <div className="job-header">
                                <div className="company-icon">
                                    <FiBriefcase />
                                </div>
                                <div className="job-meta">
                                    <h4 className="job-title">{job.title}</h4>
                                    <p className="company-name">{job.companyName}</p>
                                </div>
                            </div>

                            <div className="job-tags">
                                {job.hiringMultipleCandidates === "Yes" && (
                                    <span className="tag tag-primary">Multiple Openings</span>
                                )}
                                <span className="tag tag-muted">
                                    <FiMapPin size={12} />
                                    {job.location}
                                </span>
                                {job.jobType && (
                                    <span className="tag tag-muted">{job.jobType}</span>
                                )}
                            </div>

                            <div className="job-footer">
                                <div className="salary">
                                    <span className="salary-amount">Rs. {job.salary?.toLocaleString()}</span>
                                    <span className="salary-period">per month</span>
                                </div>
                                <Link
                                    to={`/post/application/${job._id}`}
                                    className="apply-btn"
                                    onClick={() => window.scrollTo(0, 0)}
                                >
                                    Apply Now
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeaturedJobs;
