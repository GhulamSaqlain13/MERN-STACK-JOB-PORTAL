import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { clearAllUserErrors, login } from "../store/slices/userSlice";
import { useToast } from "../context/ToastContext";
import {
    FiMail,
    FiLock,
    FiUser,
    FiBriefcase,
    FiEye,
    FiEyeOff,
    FiArrowRight
} from "react-icons/fi";

const Login = () => {
    const [role, setRole] = useState("Job Seeker");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const { loading, isAuthenticated, error } = useSelector(
        (state) => state.user
    );

    const dispatch = useDispatch();
    const navigateTo = useNavigate();
    const toast = useToast();

    const handleLogin = (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append("role", role);
        formData.append("email", email);
        formData.append("password", password);
        dispatch(login(formData));
    };

    useEffect(() => {
        if (error) {
            toast.error(error);
            dispatch(clearAllUserErrors());
        }
        if (isAuthenticated) {
            navigateTo("/");
        }
    }, [dispatch, error, loading, isAuthenticated]);

    return (
        <div className="auth-page">
            <div className="auth-container">
                <div className="auth-shell">
                    {/* Form Card */}
                    <section className="auth-card">
                        <div className="auth-card-header">
                            <h1>Welcome back</h1>
                            <p className="auth-subtitle">
                                New to Niche Nest? <Link to="/register">Create an account</Link>
                            </p>
                        </div>

                        <form onSubmit={handleLogin}>
                            {/* Role Picker */}
                            <fieldset className="role-fieldset">
                                <legend>Sign in as</legend>
                                <div className="role-picker">
                                    <div className="role-option">
                                        <input
                                            type="radio"
                                            id="role-seeker"
                                            name="role"
                                            value="Job Seeker"
                                            checked={role === "Job Seeker"}
                                            onChange={(e) => setRole(e.target.value)}
                                        />
                                        <label htmlFor="role-seeker">
                                            <span className="role-icon">
                                                <FiUser size={22} />
                                            </span>
                                            <span className="role-text">
                                                <strong>Job seeker</strong>
                                                <small>Find and apply for jobs</small>
                                            </span>
                                        </label>
                                    </div>
                                    <div className="role-option">
                                        <input
                                            type="radio"
                                            id="role-employer"
                                            name="role"
                                            value="Employer"
                                            checked={role === "Employer"}
                                            onChange={(e) => setRole(e.target.value)}
                                        />
                                        <label htmlFor="role-employer">
                                            <span className="role-icon">
                                                <FiBriefcase size={22} />
                                            </span>
                                            <span className="role-text">
                                                <strong>Employer</strong>
                                                <small>Post jobs and hire</small>
                                            </span>
                                        </label>
                                    </div>
                                </div>
                            </fieldset>

                            {/* Form Fields */}
                            <div className="auth-fields">
                                <div className="auth-field full">
                                    <label htmlFor="email">Email address</label>
                                    <div className="auth-control">
                                        <FiMail size={20} className="field-icon" />
                                        <input
                                            id="email"
                                            type="email"
                                            placeholder="you@example.com"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="auth-field full">
                                    <div className="label-row">
                                        <label htmlFor="password">Password</label>
                                        <Link to="#" className="forgot-link">Forgot password?</Link>
                                    </div>
                                    <div className="auth-control">
                                        <FiLock size={20} className="field-icon" />
                                        <input
                                            id="password"
                                            type={showPassword ? "text" : "password"}
                                            placeholder="Your password"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            required
                                        />
                                        <button
                                            type="button"
                                            className="eye-btn"
                                            onClick={() => setShowPassword(!showPassword)}
                                        >
                                            {showPassword ? <FiEyeOff size={20} /> : <FiEye size={20} />}
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="auth-actions">
                                <button type="submit" className="auth-primary" disabled={loading}>
                                    {loading ? "Signing in..." : "Sign in"}
                                    <FiArrowRight size={18} />
                                </button>
                                <div className="auth-divider">
                                    <span>Don't have an account?</span>
                                </div>
                                <Link to="/register" className="auth-secondary">
                                    Create an account
                                </Link>
                            </div>
                        </form>
                    </section>

                    {/* Brand Panel */}
                    <aside className="auth-aside">
                        <div className="aside-content">
                            <p className="aside-eyebrow">Good to see you</p>
                            <h2>Pick up <span>right where</span> you left off.</h2>
                            <p className="aside-lead">
                                Check your applications, reply to employers and see new jobs in your niches.
                            </p>
                        </div>

                        <div className="aside-preview">
                            <div className="preview-card">
                                <span className="preview-avatar" style={{ background: '#E6E619', color: '#111' }}>A</span>
                                <div className="preview-info">
                                    <strong>Senior React Developer</strong>
                                    <small>Shortlisted · Hybrid</small>
                                </div>
                            </div>
                            <div className="preview-card offset">
                                <span className="preview-avatar" style={{ background: '#FAFAF5', color: '#111' }}>D</span>
                                <div className="preview-info">
                                    <strong>Data Analyst</strong>
                                    <small>Application viewed</small>
                                </div>
                            </div>
                        </div>

                        <div className="aside-circle"></div>
                    </aside>
                </div>
            </div>
        </div>
    );
};

export default Login;
