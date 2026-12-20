import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { useToast } from "../context/ToastContext";
import { logout, clearAllUserErrors, getUser } from "../store/slices/userSlice";
import {
    clearAllApplicationErrors,
    resetApplicationSlice,
    deleteApplication,
    fetchJobSeekerApplications,
    fetchEmployerApplications,
} from "../store/slices/applicationSlice";
import {
    clearAllUpdateProfileErrors,
    updateProfile,
    updatePassword,
} from "../store/slices/updateProfileSlice";
import {
    getMyJobs,
    clearAllJobErrors,
    resetJobSlice,
} from "../store/slices/jobSlice";
import { DashboardPageSkeleton, DashboardTableSkeleton, DashboardAppListSkeleton } from "../components/skeletons/DashboardSkeleton";
import JobPost from "../components/JobPost";
import MyJobs from "../components/MyJobs";
import Applications from "../components/Applications";
import {
    FiBriefcase,
    FiGrid,
    FiSearch,
    FiUser,
    FiEdit3,
    FiLock,
    FiLogOut,
    FiMenu,
    FiX,
    FiChevronRight,
    FiChevronDown,
    FiEye,
    FiEyeOff,
    FiTrash2,
    FiFileText,
    FiUpload,
    FiPlus,
    FiUsers,
} from "react-icons/fi";

const Dashboard = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [activeView, setActiveView] = useState("overview");
    const [expandedApp, setExpandedApp] = useState(null);

    // Password form state
    const [oldPassword, setOldPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showOldPassword, setShowOldPassword] = useState(false);
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    // Profile form state
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [address, setAddress] = useState("");
    const [coverLetter, setCoverLetter] = useState("");
    const [firstNiche, setFirstNiche] = useState("");
    const [secondNiche, setSecondNiche] = useState("");
    const [thirdNiche, setThirdNiche] = useState("");
    const [resume, setResume] = useState(null);
    const [resumePreview, setResumePreview] = useState("");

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

    const { loading: userLoading, isAuthenticated, error: userError, user } = useSelector(
        (state) => state.user
    );
    const { loading: appLoading, error: appError, applications, message: appMessage } = useSelector(
        (state) => state.applications
    );
    const { loading: updateLoading, error: updateError, isUpdated } = useSelector(
        (state) => state.updateProfile
    );
    const { loading: jobLoading, error: jobError, myJobs, message: jobMessage } = useSelector(
        (state) => state.jobs
    );

    const dispatch = useDispatch();
    const navigateTo = useNavigate();
    const toast = useToast();

    // Initialize form with user data
    useEffect(() => {
        if (user) {
            setName(user.name || "");
            setEmail(user.email || "");
            setPhone(user.phone || "");
            setAddress(user.address || "");
            setCoverLetter(user.coverLetter || "");
            setFirstNiche(user.niches?.firstNiche || "");
            setSecondNiche(user.niches?.secondNiche || "");
            setThirdNiche(user.niches?.thirdNiche || "");
            setResumePreview(user.resume?.url || "");
        }
    }, [user]);

    useEffect(() => {
        if (userError) {
            toast.error(userError);
            dispatch(clearAllUserErrors());
        }
        if (!isAuthenticated) {
            navigateTo("/");
        }
    }, [dispatch, userError, isAuthenticated]);

    // Clear any stale errors on mount and when role changes
    useEffect(() => {
        dispatch(clearAllApplicationErrors());
        dispatch(clearAllJobErrors());
    }, [dispatch, user?.role]);

    // Fetch data based on role - only when user is fully loaded
    useEffect(() => {
        if (!user || !user.role) return;

        if (user.role === "Employer") {
            dispatch(fetchEmployerApplications());
            dispatch(getMyJobs());
        } else if (user.role === "Job Seeker") {
            dispatch(fetchJobSeekerApplications());
        }
    }, [dispatch, user]);

    // Handle job errors and messages (Employer only)
    useEffect(() => {
        if (user?.role === "Employer") {
            if (jobError) {
                toast.error(jobError);
                dispatch(clearAllJobErrors());
            }
            if (jobMessage) {
                toast.success(jobMessage);
                dispatch(resetJobSlice());
                dispatch(getMyJobs());
            }
        }
    }, [dispatch, jobError, jobMessage, user?.role]);

    // Handle application errors and messages
    useEffect(() => {
        if (appError && user?.role) {
            toast.error(appError);
            dispatch(clearAllApplicationErrors());
        }
        if (appMessage && user?.role) {
            toast.success(appMessage);
            dispatch(resetApplicationSlice());
            if (user?.role === "Employer") {
                dispatch(fetchEmployerApplications());
            } else {
                dispatch(fetchJobSeekerApplications());
            }
        }
    }, [dispatch, appError, appMessage, user?.role]);

    useEffect(() => {
        if (updateError) {
            toast.error(updateError);
            dispatch(clearAllUpdateProfileErrors());
        }
        if (isUpdated) {
            toast.success("Updated successfully!");
            dispatch(getUser());
            dispatch(clearAllUpdateProfileErrors());
            if (activeView === "edit") {
                setActiveView("profile");
            }
        }
    }, [dispatch, updateError, isUpdated]);

    const handleLogout = () => {
        dispatch(logout());
        toast.success("Logged out successfully.");
    };

    const handleDeleteApplication = (id) => {
        if (window.confirm("Delete this application? This can't be undone.")) {
            dispatch(deleteApplication(id));
        }
    };

    const handleUpdateProfile = (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append("name", name);
        formData.append("email", email);
        formData.append("phone", phone);
        formData.append("address", address);
        if (user?.role === "Job Seeker") {
            formData.append("firstNiche", firstNiche);
            formData.append("secondNiche", secondNiche);
            formData.append("thirdNiche", thirdNiche);
            formData.append("coverLetter", coverLetter);
        }
        if (resume) {
            formData.append("resume", resume);
        }
        dispatch(updateProfile(formData));
    };

    const handleUpdatePassword = (e) => {
        e.preventDefault();
        if (!oldPassword) {
            toast.error("Enter your current password");
            return;
        }
        if (newPassword !== confirmPassword) {
            toast.error("New passwords don't match");
            return;
        }
        if (newPassword.length < 8) {
            toast.error("Password must be at least 8 characters");
            return;
        }
        const formData = new FormData();
        formData.append("oldPassword", oldPassword);
        formData.append("newPassword", newPassword);
        formData.append("confirmPassword", confirmPassword);
        dispatch(updatePassword(formData));
        setOldPassword("");
        setNewPassword("");
        setConfirmPassword("");
    };

    const resumeHandler = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => {
                setResumePreview(reader.result);
                setResume(file);
            };
        }
    };

    const getInitials = (name) => {
        if (!name) return "U";
        return name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2);
    };

    const formatDate = (dateStr) => {
        if (!dateStr) return "N/A";
        return new Date(dateStr).toLocaleDateString("en-GB", {
            day: "numeric",
            month: "short",
            year: "numeric"
        });
    };

    // Stats
    const totalApplications = applications?.length || 0;
    const totalJobs = myJobs?.length || 0;

    // Profile completion (Job Seeker)
    const getProfileCompletion = () => {
        let complete = 0;
        const total = 5;
        if (user?.name) complete++;
        if (user?.email) complete++;
        if (user?.phone) complete++;
        if (user?.niches?.firstNiche) complete++;
        if (user?.resume?.url) complete++;
        return { complete, total, percent: Math.round((complete / total) * 100) };
    };

    const profileCompletion = getProfileCompletion();

    // Password validation
    const passwordChecks = {
        len: newPassword.length >= 8,
        case: /[a-z]/.test(newPassword) && /[A-Z]/.test(newPassword),
        num: /\d/.test(newPassword),
        sym: /[^A-Za-z0-9]/.test(newPassword),
        match: newPassword && newPassword === confirmPassword
    };

    const viewTitles = user?.role === "Employer" ? {
        overview: "Overview",
        post: "Post New Job",
        jobs: "My Jobs",
        applications: "Applications",
        profile: "My Profile",
        edit: "Update Profile",
        password: "Update Password"
    } : {
        overview: "Overview",
        applications: "My Applications",
        profile: "My Profile",
        edit: "Update Profile",
        password: "Update Password"
    };

    if (userLoading) return <DashboardPageSkeleton />;

    return (
        <div className="dashboard-wrapper">
            {/* Sidebar */}
            <aside className={`dashboard-sidebar ${sidebarOpen ? "open" : ""}`}>
                <Link to="/" className="sidebar-brand">
                    <span className="sidebar-mark">
                        <FiBriefcase size={21} />
                    </span>
                    Niche Nest
                </Link>

                <nav className="sidebar-nav">
                    <div className="sidebar-label">{user?.role === "Employer" ? "Hiring" : "Main"}</div>
                    <button
                        className={activeView === "overview" ? "active" : ""}
                        onClick={() => { setActiveView("overview"); setSidebarOpen(false); }}
                    >
                        <FiGrid size={20} />
                        Overview
                    </button>

                    {user?.role === "Employer" ? (
                        <>
                            <button
                                className={activeView === "post" ? "active" : ""}
                                onClick={() => { setActiveView("post"); setSidebarOpen(false); }}
                            >
                                <FiPlus size={20} />
                                Post New Job
                            </button>
                            <button
                                className={activeView === "jobs" ? "active" : ""}
                                onClick={() => { setActiveView("jobs"); setSidebarOpen(false); }}
                            >
                                <FiBriefcase size={20} />
                                My Jobs
                                <span className="sidebar-badge">{totalJobs}</span>
                            </button>
                            <button
                                className={activeView === "applications" ? "active" : ""}
                                onClick={() => { setActiveView("applications"); setSidebarOpen(false); }}
                            >
                                <FiUsers size={20} />
                                Applications
                                <span className="sidebar-badge">{totalApplications}</span>
                            </button>
                        </>
                    ) : (
                        <>
                            <button
                                className={activeView === "applications" ? "active" : ""}
                                onClick={() => { setActiveView("applications"); setSidebarOpen(false); }}
                            >
                                <FiBriefcase size={20} />
                                My Applications
                                <span className="sidebar-badge">{totalApplications}</span>
                            </button>
                            <Link to="/jobs" className="sidebar-link" onClick={() => setSidebarOpen(false)}>
                                <FiSearch size={20} />
                                Browse Jobs
                            </Link>
                        </>
                    )}

                    <div className="sidebar-label">Account</div>
                    <button
                        className={activeView === "profile" ? "active" : ""}
                        onClick={() => { setActiveView("profile"); setSidebarOpen(false); }}
                    >
                        <FiUser size={20} />
                        My Profile
                    </button>
                    <button
                        className={activeView === "edit" ? "active" : ""}
                        onClick={() => { setActiveView("edit"); setSidebarOpen(false); }}
                    >
                        <FiEdit3 size={20} />
                        Update Profile
                    </button>
                    <button
                        className={activeView === "password" ? "active" : ""}
                        onClick={() => { setActiveView("password"); setSidebarOpen(false); }}
                    >
                        <FiLock size={20} />
                        Update Password
                    </button>
                </nav>

                <div className="sidebar-card">
                    {user?.role === "Employer" ? (
                        <>
                            <b>Hire Faster</b>
                            <p>Post jobs to find the right candidates quickly.</p>
                            <button
                                className="btn btn-y full-width"
                                onClick={() => setActiveView("post")}
                            >
                                Post a Job
                            </button>
                        </>
                    ) : (
                        <>
                            <b>Profile Strength</b>
                            <p>Complete your profile to stand out to employers.</p>
                            <div className="sidebar-progress">
                                <div className="sidebar-progress-bar" style={{ width: `${profileCompletion.percent}%` }}></div>
                            </div>
                            <small>
                                <span>{profileCompletion.percent}% complete</span>
                                <span>{profileCompletion.complete} of {profileCompletion.total}</span>
                            </small>
                        </>
                    )}
                </div>

                <div className="sidebar-logout">
                    <button onClick={handleLogout}>
                        <FiLogOut size={20} />
                        Log Out
                    </button>
                </div>
            </aside>

            {/* Overlay for mobile */}
            <div
                className={`dashboard-overlay ${sidebarOpen ? "show" : ""}`}
                onClick={() => setSidebarOpen(false)}
            ></div>

            {/* Main Content */}
            <div className="dashboard-main">
                {/* Topbar */}
                <header className="dashboard-topbar">
                    <button
                        className="topbar-menu-btn"
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                    >
                        {sidebarOpen ? <FiX size={20} /> : <FiMenu size={20} />}
                    </button>

                    <div className="topbar-crumbs">
                        <span>Dashboard</span>
                        <b>{viewTitles[activeView]}</b>
                    </div>

                    <div className="topbar-user" style={{ marginLeft: "auto" }}>
                        <span className="topbar-avatar">{getInitials(user?.name)}</span>
                        <span className="topbar-user-info">
                            {user?.name}
                            <small>{user?.role}</small>
                        </span>
                    </div>
                </header>

                {/* Content */}
                <main className="dashboard-content">
                    {/* Overview View */}
                    {activeView === "overview" && (
                        <section className="dash-view">
                            <div className="dash-welcome">
                                <div className="dash-welcome-text">
                                    <h1>Welcome back, <span>{user?.name?.split(" ")[0]}</span></h1>
                                    <p>{user?.role === "Employer"
                                        ? "Here's what's happening with your job posts."
                                        : "Here's how your job search is going."}</p>
                                </div>
                                <div className="dash-welcome-actions">
                                    {user?.role === "Employer" ? (
                                        <>
                                            <button
                                                className="btn btn-y"
                                                onClick={() => setActiveView("post")}
                                            >
                                                <FiPlus size={16} /> Post a New Job
                                            </button>
                                            <button
                                                className="btn btn-ghost-light"
                                                onClick={() => setActiveView("applications")}
                                            >
                                                Review Applicants
                                            </button>
                                        </>
                                    ) : (
                                        <>
                                            <Link to="/jobs" className="btn btn-y">
                                                <FiSearch size={16} /> Find New Jobs
                                            </Link>
                                            <button
                                                className="btn btn-ghost-light"
                                                onClick={() => setActiveView("edit")}
                                            >
                                                Edit Profile
                                            </button>
                                        </>
                                    )}
                                </div>
                            </div>

                            <div className="dash-stats">
                                {user?.role === "Employer" ? (
                                    <>
                                        <div className="dash-stat">
                                            <div className="dash-stat-top">
                                                <span className="dash-stat-label">Posted Jobs</span>
                                                <span className="dash-stat-icon" style={{ background: "var(--yellow-soft)" }}>
                                                    <FiBriefcase size={20} />
                                                </span>
                                            </div>
                                            <div className="dash-stat-num">{totalJobs}</div>
                                        </div>
                                        <div className="dash-stat">
                                            <div className="dash-stat-top">
                                                <span className="dash-stat-label">Total Applicants</span>
                                                <span className="dash-stat-icon" style={{ background: "var(--blue-bg)" }}>
                                                    <FiUsers size={20} color="#22477F" />
                                                </span>
                                            </div>
                                            <div className="dash-stat-num">{totalApplications}</div>
                                        </div>
                                    </>
                                ) : (
                                    <div className="dash-stat">
                                        <div className="dash-stat-top">
                                            <span className="dash-stat-label">Total Applications</span>
                                            <span className="dash-stat-icon" style={{ background: "var(--yellow-soft)" }}>
                                                <FiBriefcase size={20} />
                                            </span>
                                        </div>
                                        <div className="dash-stat-num">{totalApplications}</div>
                                    </div>
                                )}
                            </div>

                            <div className="dash-grid2">
                                <div className="dash-panel">
                                    <div className="dash-panel-head">
                                        <div>
                                            <h2>{user?.role === "Employer" ? "Recent Applicants" : "Recent Applications"}</h2>
                                            <p>{user?.role === "Employer"
                                                ? "People who applied to your jobs"
                                                : "Jobs you've applied to"}</p>
                                        </div>
                                        <button
                                            className="dash-link"
                                            onClick={() => setActiveView("applications")}
                                        >
                                            View All
                                        </button>
                                    </div>

                                    {appLoading ? (
                                        <DashboardTableSkeleton rows={5} />
                                    ) : applications && applications.length > 0 ? (
                                        <div className="dash-table-wrap">
                                            <table className="dash-table">
                                                <thead>
                                                    <tr>
                                                        <th>{user?.role === "Employer" ? "Applicant" : "Job"}</th>
                                                        <th>Date</th>
                                                        <th></th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {applications.slice(0, 5).map((app) => (
                                                        <tr key={app._id}>
                                                            <td>
                                                                <div className="dash-job-cell">
                                                                    <span className="dash-logo">
                                                                        {user?.role === "Employer"
                                                                            ? (app.jobSeekerInfo?.name?.[0] || "A")
                                                                            : (app.jobInfo?.jobTitle?.[0] || "J")}
                                                                    </span>
                                                                    <div>
                                                                        <b>{user?.role === "Employer"
                                                                            ? app.jobSeekerInfo?.name
                                                                            : app.jobInfo?.jobTitle}</b>
                                                                        <small>
                                                                            {user?.role === "Employer"
                                                                                ? `Applied for: ${app.jobInfo?.jobTitle}`
                                                                                : `Application #${app._id?.slice(-6)}`}
                                                                        </small>
                                                                    </div>
                                                                </div>
                                                            </td>
                                                            <td style={{ whiteSpace: "nowrap", color: "var(--muted)" }}>
                                                                {formatDate(app.createdAt)}
                                                            </td>
                                                            <td style={{ textAlign: "right" }}>
                                                                <button
                                                                    className="dash-row-btn"
                                                                    onClick={() => {
                                                                        setActiveView("applications");
                                                                        setExpandedApp(app._id);
                                                                    }}
                                                                >
                                                                    <FiChevronRight size={16} />
                                                                </button>
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    ) : (
                                        <p style={{ color: "var(--muted)", padding: "20px 0" }}>
                                            {user?.role === "Employer"
                                                ? "No applications yet. Post a job to get started!"
                                                : "No applications yet. Start applying to jobs!"}
                                        </p>
                                    )}
                                </div>

                                <div className="dash-side-panels">
                                    <div className="dash-panel dash-profile-card">
                                        <div className="dash-big-avatar">{getInitials(user?.name)}</div>
                                        <h3>{user?.name}</h3>
                                        <div className="dash-role">{user?.role} · {user?.address || "Location"}</div>
                                        {user?.role === "Job Seeker" && user?.niches && (
                                            <div className="dash-niche-tags">
                                                {user.niches.firstNiche && <span className="dash-tag">{user.niches.firstNiche}</span>}
                                                {user.niches.secondNiche && <span className="dash-tag">{user.niches.secondNiche}</span>}
                                                {user.niches.thirdNiche && <span className="dash-tag">{user.niches.thirdNiche}</span>}
                                            </div>
                                        )}
                                        <button
                                            className="btn btn-o full-width"
                                            onClick={() => setActiveView("profile")}
                                        >
                                            View Full Profile
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </section>
                    )}

                    {/* Applications View - Job Seeker */}
                    {activeView === "applications" && user?.role === "Job Seeker" && (
                        <section className="dash-view">
                            <div className="dash-toolbar">
                                <h2 style={{ margin: 0, fontSize: "18px" }}>My Applications ({totalApplications})</h2>
                                <Link to="/jobs" className="btn btn-k" style={{ marginLeft: "auto" }}>
                                    <FiPlus size={16} /> Apply to More Jobs
                                </Link>
                            </div>

                            {appLoading ? (
                                <DashboardAppListSkeleton count={4} />
                            ) : applications && applications.length > 0 ? (
                                <div className="dash-app-list">
                                    {applications.map((app) => (
                                        <article
                                            key={app._id}
                                            className={`dash-app ${expandedApp === app._id ? "open" : ""}`}
                                        >
                                            <div className="dash-app-head">
                                                <div className="dash-job-cell">
                                                    <span className="dash-logo">
                                                        {app.jobInfo?.jobTitle?.[0] || "J"}
                                                    </span>
                                                    <div>
                                                        <b>{app.jobInfo?.jobTitle}</b>
                                                        <small>Applied on {formatDate(app.createdAt)}</small>
                                                    </div>
                                                </div>
                                                <button
                                                    className="dash-expand"
                                                    onClick={() => setExpandedApp(expandedApp === app._id ? null : app._id)}
                                                >
                                                    <FiChevronDown size={16} />
                                                </button>
                                            </div>

                                            {expandedApp === app._id && (
                                                <div className="dash-app-body">
                                                    <div className="dash-details">
                                                        <div>
                                                            <span>Name</span>
                                                            <b>{app.jobSeekerInfo?.name}</b>
                                                        </div>
                                                        <div>
                                                            <span>Email</span>
                                                            <b>{app.jobSeekerInfo?.email}</b>
                                                        </div>
                                                        <div>
                                                            <span>Phone</span>
                                                            <b>{app.jobSeekerInfo?.phone}</b>
                                                        </div>
                                                        <div>
                                                            <span>Address</span>
                                                            <b>{app.jobSeekerInfo?.address}</b>
                                                        </div>
                                                    </div>
                                                    {app.jobSeekerInfo?.coverLetter && (
                                                        <div className="dash-cover">
                                                            <span>Cover Letter</span>
                                                            <p>{app.jobSeekerInfo.coverLetter}</p>
                                                        </div>
                                                    )}
                                                    <div className="dash-app-actions">
                                                        <button
                                                            className="btn btn-danger"
                                                            onClick={() => handleDeleteApplication(app._id)}
                                                        >
                                                            <FiTrash2 size={16} /> Delete Application
                                                        </button>
                                                        {app.jobSeekerInfo?.resume?.url && (
                                                            <Link
                                                                to={app.jobSeekerInfo.resume.url}
                                                                target="_blank"
                                                                className="btn btn-y"
                                                            >
                                                                <FiFileText size={16} /> View Resume
                                                            </Link>
                                                        )}
                                                    </div>
                                                </div>
                                            )}
                                        </article>
                                    ))}
                                </div>
                            ) : (
                                <div className="dash-panel" style={{ textAlign: "center", padding: "48px" }}>
                                    <h2 style={{ fontSize: "18px" }}>No applications yet</h2>
                                    <p style={{ color: "var(--muted)", margin: "6px 0 16px" }}>
                                        Browse open jobs and start applying!
                                    </p>
                                    <Link to="/jobs" className="btn btn-y">Browse Jobs</Link>
                                </div>
                            )}
                        </section>
                    )}

                    {/* Profile View */}
                    {activeView === "profile" && (
                        <section className="dash-view">
                            <div className="dash-grid2" style={{ marginTop: 0 }}>
                                <div className="dash-panel">
                                    <div className="dash-panel-head">
                                        <div>
                                            <h2>Personal Information</h2>
                                            <p>Your account details</p>
                                        </div>
                                        <button
                                            className="btn btn-o"
                                            onClick={() => setActiveView("edit")}
                                        >
                                            <FiEdit3 size={16} /> Edit
                                        </button>
                                    </div>
                                    <div className="dash-details" style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
                                        <div>
                                            <span>Full Name</span>
                                            <b>{user?.name || "Not set"}</b>
                                        </div>
                                        <div>
                                            <span>Email</span>
                                            <b>{user?.email || "Not set"}</b>
                                        </div>
                                        <div>
                                            <span>Phone</span>
                                            <b>{user?.phone || "Not set"}</b>
                                        </div>
                                        <div>
                                            <span>Address</span>
                                            <b>{user?.address || "Not set"}</b>
                                        </div>
                                        <div>
                                            <span>Role</span>
                                            <b>{user?.role}</b>
                                        </div>
                                        <div>
                                            <span>Joined</span>
                                            <b>{formatDate(user?.createdAt)}</b>
                                        </div>
                                    </div>
                                    {user?.role === "Job Seeker" && user?.coverLetter && (
                                        <div className="dash-cover">
                                            <span>Cover Letter</span>
                                            <p>{user.coverLetter}</p>
                                        </div>
                                    )}
                                </div>

                                <div className="dash-side-panels">
                                    {user?.role === "Job Seeker" && (
                                        <>
                                            <div className="dash-panel">
                                                <div className="dash-panel-head">
                                                    <h2>My Niches</h2>
                                                </div>
                                                <ul className="dash-info-list">
                                                    <li>
                                                        <span className="dash-info-ic">1</span>
                                                        <div>
                                                            <span>First Niche</span>
                                                            {user?.niches?.firstNiche || "Not set"}
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <span className="dash-info-ic">2</span>
                                                        <div>
                                                            <span>Second Niche</span>
                                                            {user?.niches?.secondNiche || "Not set"}
                                                        </div>
                                                    </li>
                                                    <li>
                                                        <span className="dash-info-ic">3</span>
                                                        <div>
                                                            <span>Third Niche</span>
                                                            {user?.niches?.thirdNiche || "Not set"}
                                                        </div>
                                                    </li>
                                                </ul>
                                            </div>

                                            <div className="dash-panel">
                                                <div className="dash-panel-head">
                                                    <h2>Resume</h2>
                                                </div>
                                                <div className="dash-upload-preview">
                                                    <span className="dash-info-ic" style={{ width: "44px", height: "44px", background: "var(--yellow-soft)" }}>
                                                        <FiFileText size={20} />
                                                    </span>
                                                    <div style={{ flex: 1 }}>
                                                        <b>{user?.resume?.url ? "Resume uploaded" : "No resume yet"}</b>
                                                        <small>PDF or image, up to 5 MB</small>
                                                    </div>
                                                    {user?.resume?.url ? (
                                                        <Link to={user.resume.url} target="_blank" className="btn btn-k">
                                                            View
                                                        </Link>
                                                    ) : (
                                                        <button className="btn btn-k" onClick={() => setActiveView("edit")}>
                                                            Upload
                                                        </button>
                                                    )}
                                                </div>
                                            </div>
                                        </>
                                    )}
                                </div>
                            </div>
                        </section>
                    )}

                    {/* Edit Profile View */}
                    {activeView === "edit" && (
                        <section className="dash-view">
                            <form className="dash-panel" onSubmit={handleUpdateProfile}>
                                <div className="dash-panel-head">
                                    <div>
                                        <h2>Update Profile</h2>
                                        <p>Keep your details current</p>
                                    </div>
                                </div>
                                <div className="dash-form-grid">
                                    <div className="dash-field">
                                        <label>Full Name</label>
                                        <div className="dash-control">
                                            <input
                                                type="text"
                                                value={name}
                                                onChange={(e) => setName(e.target.value)}
                                            />
                                        </div>
                                    </div>
                                    <div className="dash-field">
                                        <label>Email</label>
                                        <div className="dash-control">
                                            <input
                                                type="email"
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                            />
                                        </div>
                                    </div>
                                    <div className="dash-field">
                                        <label>Phone</label>
                                        <div className="dash-control">
                                            <input
                                                type="tel"
                                                value={phone}
                                                onChange={(e) => setPhone(e.target.value)}
                                            />
                                        </div>
                                    </div>
                                    <div className="dash-field">
                                        <label>Address</label>
                                        <div className="dash-control">
                                            <input
                                                type="text"
                                                value={address}
                                                onChange={(e) => setAddress(e.target.value)}
                                            />
                                        </div>
                                    </div>

                                    {user?.role === "Job Seeker" && (
                                        <>
                                            <div className="dash-field">
                                                <label>First Niche</label>
                                                <div className="dash-control">
                                                    <select value={firstNiche} onChange={(e) => setFirstNiche(e.target.value)}>
                                                        <option value="">Select niche</option>
                                                        {nichesArray.map((n, i) => (
                                                            <option key={i} value={n}>{n}</option>
                                                        ))}
                                                    </select>
                                                </div>
                                            </div>
                                            <div className="dash-field">
                                                <label>Second Niche</label>
                                                <div className="dash-control">
                                                    <select value={secondNiche} onChange={(e) => setSecondNiche(e.target.value)}>
                                                        <option value="">Select niche</option>
                                                        {nichesArray.map((n, i) => (
                                                            <option key={i} value={n}>{n}</option>
                                                        ))}
                                                    </select>
                                                </div>
                                            </div>
                                            <div className="dash-field">
                                                <label>Third Niche</label>
                                                <div className="dash-control">
                                                    <select value={thirdNiche} onChange={(e) => setThirdNiche(e.target.value)}>
                                                        <option value="">Select niche</option>
                                                        {nichesArray.map((n, i) => (
                                                            <option key={i} value={n}>{n}</option>
                                                        ))}
                                                    </select>
                                                </div>
                                            </div>
                                            <div className="dash-field full">
                                                <label>Cover Letter</label>
                                                <div className="dash-control area">
                                                    <textarea
                                                        value={coverLetter}
                                                        onChange={(e) => setCoverLetter(e.target.value)}
                                                        rows={5}
                                                    />
                                                </div>
                                            </div>
                                            <div className="dash-field full">
                                                <label>Resume</label>
                                                <label className="dash-upload">
                                                    <span className="dash-info-ic" style={{ width: "44px", height: "44px", background: "var(--yellow-soft)" }}>
                                                        <FiUpload size={20} />
                                                    </span>
                                                    <div style={{ flex: 1 }}>
                                                        <b>{resume ? resume.name : "Click to upload your resume"}</b>
                                                        <small>PDF or image, up to 5 MB</small>
                                                    </div>
                                                    <input
                                                        type="file"
                                                        accept=".pdf,image/*"
                                                        onChange={resumeHandler}
                                                        style={{ display: "none" }}
                                                    />
                                                </label>
                                                {user?.resume?.url && !resume && (
                                                    <div style={{ marginTop: "10px" }}>
                                                        <Link to={user.resume.url} target="_blank" className="dash-link">
                                                            View current resume
                                                        </Link>
                                                    </div>
                                                )}
                                            </div>
                                        </>
                                    )}
                                </div>
                                <div className="dash-form-foot">
                                    <button
                                        type="button"
                                        className="btn btn-o"
                                        onClick={() => setActiveView("profile")}
                                    >
                                        Cancel
                                    </button>
                                    <button type="submit" className="btn btn-k" disabled={updateLoading}>
                                        {updateLoading ? "Saving..." : "Save Changes"}
                                    </button>
                                </div>
                            </form>
                        </section>
                    )}

                    {/* Password View */}
                    {activeView === "password" && (
                        <section className="dash-view">
                            <div className="dash-grid2" style={{ marginTop: 0 }}>
                                <form className="dash-panel" onSubmit={handleUpdatePassword}>
                                    <div className="dash-panel-head">
                                        <div>
                                            <h2>Update Password</h2>
                                            <p>Use a strong password you don't use anywhere else</p>
                                        </div>
                                    </div>
                                    <div className="dash-form-grid" style={{ gridTemplateColumns: "1fr" }}>
                                        <div className="dash-field">
                                            <label>Current Password</label>
                                            <div className="dash-control">
                                                <input
                                                    type={showOldPassword ? "text" : "password"}
                                                    value={oldPassword}
                                                    onChange={(e) => setOldPassword(e.target.value)}
                                                />
                                                <button
                                                    type="button"
                                                    className="dash-eye-btn"
                                                    onClick={() => setShowOldPassword(!showOldPassword)}
                                                >
                                                    {showOldPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                                                </button>
                                            </div>
                                        </div>
                                        <div className="dash-field">
                                            <label>New Password</label>
                                            <div className="dash-control">
                                                <input
                                                    type={showNewPassword ? "text" : "password"}
                                                    value={newPassword}
                                                    onChange={(e) => setNewPassword(e.target.value)}
                                                />
                                                <button
                                                    type="button"
                                                    className="dash-eye-btn"
                                                    onClick={() => setShowNewPassword(!showNewPassword)}
                                                >
                                                    {showNewPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                                                </button>
                                            </div>
                                        </div>
                                        <div className="dash-field">
                                            <label>Confirm New Password</label>
                                            <div className="dash-control">
                                                <input
                                                    type={showConfirmPassword ? "text" : "password"}
                                                    value={confirmPassword}
                                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                                />
                                                <button
                                                    type="button"
                                                    className="dash-eye-btn"
                                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                                >
                                                    {showConfirmPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="dash-form-foot">
                                        <button
                                            type="button"
                                            className="btn btn-o"
                                            onClick={() => {
                                                setOldPassword("");
                                                setNewPassword("");
                                                setConfirmPassword("");
                                            }}
                                        >
                                            Clear
                                        </button>
                                        <button type="submit" className="btn btn-k" disabled={updateLoading}>
                                            {updateLoading ? "Updating..." : "Update Password"}
                                        </button>
                                    </div>
                                </form>

                                <div className="dash-panel">
                                    <div className="dash-panel-head">
                                        <h2>Password Must Have</h2>
                                    </div>
                                    <ul className="dash-rules">
                                        <li className={passwordChecks.len ? "ok" : ""}>
                                            <i>{passwordChecks.len ? "✓" : ""}</i>
                                            At least 8 characters
                                        </li>
                                        <li className={passwordChecks.case ? "ok" : ""}>
                                            <i>{passwordChecks.case ? "✓" : ""}</i>
                                            Upper and lower case letters
                                        </li>
                                        <li className={passwordChecks.num ? "ok" : ""}>
                                            <i>{passwordChecks.num ? "✓" : ""}</i>
                                            At least one number
                                        </li>
                                        <li className={passwordChecks.sym ? "ok" : ""}>
                                            <i>{passwordChecks.sym ? "✓" : ""}</i>
                                            At least one symbol
                                        </li>
                                        <li className={passwordChecks.match ? "ok" : ""}>
                                            <i>{passwordChecks.match ? "✓" : ""}</i>
                                            Both new passwords match
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </section>
                    )}

                    {/* Post Job View - Employer Only */}
                    {activeView === "post" && user?.role === "Employer" && (
                        <section className="dash-view">
                            <JobPost />
                        </section>
                    )}

                    {/* Applications View - Employer Only */}
                    {activeView === "applications" && user?.role === "Employer" && (
                        <section className="dash-view">
                            <Applications />
                        </section>
                    )}

                    {/* My Jobs View - Employer Only */}
                    {activeView === "jobs" && user?.role === "Employer" && (
                        <section className="dash-view">
                            <MyJobs />
                        </section>
                    )}
                </main>
            </div>
        </div>
    );
};

export default Dashboard;
