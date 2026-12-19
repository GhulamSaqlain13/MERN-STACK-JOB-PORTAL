import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { clearAllUserErrors, register } from "../store/slices/userSlice";
import { useToast } from "../context/ToastContext";
import {
    FiUser,
    FiBriefcase,
    FiMail,
    FiPhone,
    FiMapPin,
    FiLock,
    FiEye,
    FiEyeOff,
    FiFileText,
    FiArrowRight,
    FiCheck,
    FiChevronDown
} from "react-icons/fi";

const Register = () => {
    const [role, setRole] = useState("Job Seeker");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [address, setAddress] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [firstNiche, setFirstNiche] = useState("");
    const [secondNiche, setSecondNiche] = useState("");
    const [thirdNiche, setThirdNiche] = useState("");
    const [coverLetter, setCoverLetter] = useState("");
    const [resume, setResume] = useState("");

    const nichesArray = [
        "Software Development",
        "Web Development",
        "Cybersecurity",
        "Data Science",
        "Artificial Intelligence",
        "Cloud Computing",
        "DevOps",
        "Mobile App Development",
        "Blockchain",
        "Database Administration",
        "Network Administration",
        "UI/UX Design",
        "Game Development",
        "IoT (Internet of Things)",
        "Big Data",
        "Machine Learning",
        "IT Project Management",
        "IT Support and Helpdesk",
        "Systems Administration",
        "IT Consulting",
    ];

    const resumeHandler = (e) => {
        const file = e.target.files[0];
        setResume(file);
    };

    const { loading, isAuthenticated, error, message } = useSelector(
        (state) => state.user
    );

    const dispatch = useDispatch();
    const navigateTo = useNavigate();
    const toast = useToast();

    const handleRegister = (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append("role", role);
        formData.append("name", name);
        formData.append("email", email);
        formData.append("phone", phone);
        formData.append("address", address);
        formData.append("password", password);
        if (role === "Job Seeker") {
            formData.append("firstNiche", firstNiche);
            formData.append("secondNiche", secondNiche);
            formData.append("thirdNiche", thirdNiche);
            formData.append("coverLetter", coverLetter);
            formData.append("resume", resume);
        }
        dispatch(register(formData));
    };

    useEffect(() => {
        if (error) {
            toast.error(error);
            dispatch(clearAllUserErrors());
        }
        if (isAuthenticated) {
            navigateTo("/");
        }
    }, [dispatch, error, loading, isAuthenticated, message]);

    // Password strength
    const getPasswordStrength = () => {
        let strength = 0;
        if (password.length >= 8) strength++;
        if (/[A-Z]/.test(password) && /[a-z]/.test(password)) strength++;
        if (/\d/.test(password)) strength++;
        if (/[^A-Za-z0-9]/.test(password)) strength++;
        return strength;
    };

    const strengthColors = ["#D9534F", "#E8A33D", "#E6E619", "#2E9E5B"];
    const passwordStrength = getPasswordStrength();

    return (
        <div className="auth-page">
            <div className="auth-container">
                <div className="auth-shell">
                    {/* Brand Panel */}
                    <aside className="auth-aside">
                        <div className="aside-content">
                            <p className="aside-eyebrow">Join Niche Nest</p>
                            <h2>Your next role is <span>one profile</span> away.</h2>
                            <p className="aside-lead">
                                Create a free account to apply for jobs in your niche,
                                or to post openings and reach specialists.
                            </p>
                        </div>

                        <ul className="aside-perks">
                            <li>
                                <span className="perk-icon"><FiCheck size={18} /></span>
                                <div>
                                    <strong>Free for job seekers</strong>
                                    <span>Browse, save and apply at no cost.</span>
                                </div>
                            </li>
                            <li>
                                <span className="perk-icon"><FiCheck size={18} /></span>
                                <div>
                                    <strong>Matched to your niche</strong>
                                    <span>Pick up to three specialties you care about.</span>
                                </div>
                            </li>
                            <li>
                                <span className="perk-icon"><FiCheck size={18} /></span>
                                <div>
                                    <strong>Set up in minutes</strong>
                                    <span>One form — you can edit your profile anytime.</span>
                                </div>
                            </li>
                        </ul>

                        <div className="aside-circle"></div>
                    </aside>

                    {/* Form Card */}
                    <section className="auth-card">
                        <div className="auth-card-header">
                            <h1>Create your account</h1>
                            <p className="auth-subtitle">
                                Already have one? <Link to="/login">Sign in</Link>
                            </p>
                        </div>

                        <form onSubmit={handleRegister}>
                            {/* Role Picker */}
                            <fieldset className="role-fieldset">
                                <legend>Register as</legend>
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
                                <div className="auth-field">
                                    <label htmlFor="name">Full name</label>
                                    <div className="auth-control">
                                        <FiUser size={20} className="field-icon" />
                                        <input
                                            id="name"
                                            type="text"
                                            placeholder="Your name"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="auth-field">
                                    <label htmlFor="phone">Phone number</label>
                                    <div className="auth-control">
                                        <FiPhone size={20} className="field-icon" />
                                        <input
                                            id="phone"
                                            type="tel"
                                            placeholder="+92 300 1234567"
                                            value={phone}
                                            onChange={(e) => setPhone(e.target.value)}
                                            required
                                        />
                                    </div>
                                </div>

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
                                    <label htmlFor="address">Address</label>
                                    <div className="auth-control">
                                        <FiMapPin size={20} className="field-icon" />
                                        <input
                                            id="address"
                                            type="text"
                                            placeholder="Street, city"
                                            value={address}
                                            onChange={(e) => setAddress(e.target.value)}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="auth-field full">
                                    <label htmlFor="password">Password</label>
                                    <div className="auth-control">
                                        <FiLock size={20} className="field-icon" />
                                        <input
                                            id="password"
                                            type={showPassword ? "text" : "password"}
                                            placeholder="At least 8 characters"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            minLength={8}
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
                                    <div className="password-meter">
                                        {[0, 1, 2, 3].map((i) => (
                                            <span
                                                key={i}
                                                className="meter-bar"
                                                style={{
                                                    background: i < passwordStrength
                                                        ? strengthColors[passwordStrength - 1]
                                                        : '#E3E3DA'
                                                }}
                                            ></span>
                                        ))}
                                    </div>
                                    <p className="field-hint">
                                        Use 8+ characters with a mix of letters, numbers and symbols.
                                    </p>
                                </div>
                            </div>

                            {/* Job Seeker Extras */}
                            {role === "Job Seeker" && (
                                <div className="seeker-section">
                                    <div className="seeker-box">
                                        <h3>Your niches</h3>
                                        <p>Choose up to three so we can match you with the right jobs.</p>

                                        <div className="niches-grid">
                                            <div className="auth-field">
                                                <label htmlFor="niche1">First niche</label>
                                                <div className="auth-control select-control">
                                                    <select
                                                        id="niche1"
                                                        value={firstNiche}
                                                        onChange={(e) => setFirstNiche(e.target.value)}
                                                    >
                                                        <option value="">Select</option>
                                                        {nichesArray.map((niche, index) => (
                                                            <option key={index} value={niche}>{niche}</option>
                                                        ))}
                                                    </select>
                                                    <FiChevronDown size={16} className="select-arrow" />
                                                </div>
                                            </div>

                                            <div className="auth-field">
                                                <label htmlFor="niche2">Second niche</label>
                                                <div className="auth-control select-control">
                                                    <select
                                                        id="niche2"
                                                        value={secondNiche}
                                                        onChange={(e) => setSecondNiche(e.target.value)}
                                                    >
                                                        <option value="">Select</option>
                                                        {nichesArray.map((niche, index) => (
                                                            <option key={index} value={niche}>{niche}</option>
                                                        ))}
                                                    </select>
                                                    <FiChevronDown size={16} className="select-arrow" />
                                                </div>
                                            </div>

                                            <div className="auth-field">
                                                <label htmlFor="niche3">Third niche</label>
                                                <div className="auth-control select-control">
                                                    <select
                                                        id="niche3"
                                                        value={thirdNiche}
                                                        onChange={(e) => setThirdNiche(e.target.value)}
                                                    >
                                                        <option value="">Select</option>
                                                        {nichesArray.map((niche, index) => (
                                                            <option key={index} value={niche}>{niche}</option>
                                                        ))}
                                                    </select>
                                                    <FiChevronDown size={16} className="select-arrow" />
                                                </div>
                                            </div>
                                        </div>

                                        <div className="auth-field" style={{ marginTop: '16px' }}>
                                            <label htmlFor="cover">
                                                Cover letter <span className="optional">(optional)</span>
                                            </label>
                                            <div className="auth-control textarea-control">
                                                <FiFileText size={20} className="field-icon" />
                                                <textarea
                                                    id="cover"
                                                    placeholder="A short intro employers will see with your applications"
                                                    value={coverLetter}
                                                    onChange={(e) => setCoverLetter(e.target.value)}
                                                    rows={4}
                                                />
                                            </div>
                                        </div>

                                        <div className="auth-field" style={{ marginTop: '16px' }}>
                                            <label htmlFor="resume">
                                                Resume <span className="optional">(optional)</span>
                                            </label>
                                            <div className="auth-control file-control">
                                                <input
                                                    id="resume"
                                                    type="file"
                                                    onChange={resumeHandler}
                                                    accept=".pdf,.doc,.docx"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Actions */}
                            <div className="auth-actions">
                                <button type="submit" className="auth-primary" disabled={loading}>
                                    {loading ? "Creating account..." : "Create account"}
                                    <FiArrowRight size={18} />
                                </button>
                                <div className="auth-divider">
                                    <span>Already a member?</span>
                                </div>
                                <Link to="/login" className="auth-secondary">
                                    Sign in instead
                                </Link>
                            </div>
                        </form>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default Register;
