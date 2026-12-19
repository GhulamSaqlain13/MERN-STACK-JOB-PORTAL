import React from 'react';
import { Link } from "react-router-dom";
import { FiHome } from "react-icons/fi";

const NotFound = () => {
    return (
        <section className="notfound">
            <div className="content">
                <h1>404</h1>
                <p>Oops! The page you're looking for doesn't exist.</p>
                <Link to="/" className="btn btn-dark">
                    <FiHome />
                    Back to Home
                </Link>
            </div>
        </section>
    );
};

export default NotFound;
