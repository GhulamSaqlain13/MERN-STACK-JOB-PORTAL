import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { Link, useLocation } from "react-router-dom";
import { GiHamburgerMenu } from "react-icons/gi";
import { FiBriefcase } from "react-icons/fi";

const Navbar = () => {
    const [show, setShow] = useState(false);
    const { isAuthenticated } = useSelector(state => state.user);
    const location = useLocation();

    const isActive = (path) => location.pathname === path;

    return (
        <nav className="navbar">
            <div className="nav-container">
                {/* Logo */}
                <Link to="/" className="logo" onClick={() => setShow(false)}>
                    <div className="logo-icon">
                        <FiBriefcase size={20} color="#111" />
                    </div>
                    <span>Niche Nest</span>
                </Link>

                {/* Navigation Links */}
                <div className={show ? "links show" : "links"}>
                    <ul>
                        <li>
                            <Link
                                to="/"
                                className={isActive('/') ? 'active' : ''}
                                onClick={() => setShow(false)}
                            >
                                Home
                            </Link>
                        </li>
                        <li>
                            <Link
                                to="/jobs"
                                className={isActive('/jobs') ? 'active' : ''}
                                onClick={() => setShow(false)}
                            >
                                Jobs
                            </Link>
                        </li>
                        {isAuthenticated && (
                            <li>
                                <Link
                                    to="/dashboard"
                                    className={isActive('/dashboard') ? 'active' : ''}
                                    onClick={() => setShow(false)}
                                >
                                    Dashboard
                                </Link>
                            </li>
                        )}
                    </ul>

                    {/* Auth Buttons */}
                    <div className="auth-buttons">
                        {isAuthenticated ? (
                            <Link
                                to="/dashboard"
                                className="btn-primary"
                                onClick={() => setShow(false)}
                            >
                                My Account
                            </Link>
                        ) : (
                            <>
                                <Link
                                    to="/login"
                                    className="btn-outline"
                                    onClick={() => setShow(false)}
                                >
                                    Sign In
                                </Link>
                                <Link
                                    to="/register"
                                    className="btn-primary"
                                    onClick={() => setShow(false)}
                                >
                                    Get Started
                                </Link>
                            </>
                        )}
                    </div>
                </div>

                {/* Hamburger Menu */}
                <button className="hamburger" onClick={() => setShow(!show)}>
                    <GiHamburgerMenu />
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
