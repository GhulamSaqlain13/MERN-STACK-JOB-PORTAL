import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import {
    FaSquareXTwitter,
    FaSquareInstagram,
    FaYoutube,
    FaLinkedin,
} from "react-icons/fa6";
import { FiBriefcase } from "react-icons/fi";

const Footer = () => {
    const { isAuthenticated } = useSelector((state) => state.user);

    return (
        <>
            <footer>
                <div className="footer-container">
                    {/* Brand Section */}
                    <div className="footer-brand">
                        <div className="logo">
                            <div className="logo-icon">
                                <FiBriefcase size={20} color="#111" />
                            </div>
                            <span>Niche Nest</span>
                        </div>
                        <p>
                            Connecting talented professionals with amazing opportunities.
                            Your next career move starts here.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="footer-links">
                        <h4>Quick Links</h4>
                        <ul>
                            <li>
                                <Link to="/" onClick={() => window.scrollTo(0, 0)}>Home</Link>
                            </li>
                            <li>
                                <Link to="/jobs" onClick={() => window.scrollTo(0, 0)}>Browse Jobs</Link>
                            </li>
                            {isAuthenticated && (
                                <li>
                                    <Link to="/dashboard" onClick={() => window.scrollTo(0, 0)}>Dashboard</Link>
                                </li>
                            )}
                            <li>
                                <Link to="/register" onClick={() => window.scrollTo(0, 0)}>Post a Job</Link>
                            </li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div className="footer-links">
                        <h4>Support</h4>
                        <ul>
                            <li>
                                <a href="mailto:support@nichenest.com">support@nichenest.com</a>
                            </li>
                            <li>
                                <a href="tel:+921111111111">+92 111 111 1111</a>
                            </li>
                            <li>
                                <span>Karachi, Pakistan</span>
                            </li>
                        </ul>
                    </div>

                    {/* Social Links */}
                    <div className="footer-links">
                        <h4>Follow Us</h4>
                        <ul>
                            <li>
                                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                                    <FaSquareXTwitter /> Twitter
                                </a>
                            </li>
                            <li>
                                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                                    <FaSquareInstagram /> Instagram
                                </a>
                            </li>
                            <li>
                                <a href="https://youtube.com" target="_blank" rel="noopener noreferrer">
                                    <FaYoutube /> Youtube
                                </a>
                            </li>
                            <li>
                                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                                    <FaLinkedin /> LinkedIn
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </footer>
            <div className="copyright">
                &copy; {new Date().getFullYear()} Niche Nest. All Rights Reserved.
            </div>
        </>
    );
};

export default Footer;
