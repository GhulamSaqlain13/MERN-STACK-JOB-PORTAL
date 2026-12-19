import React, { useEffect } from "react";
import "./styles/theme.css";
import "./App.css";
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Jobs from './pages/Jobs';
import Login from './pages/Login';
import NotFound from './pages/NotFound';
import PostApplication from './pages/PostApplication';
import Register from './pages/Register';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useDispatch } from 'react-redux';
import { getUser } from './store/slices/userSlice';

const AppContent = () => {
    const location = useLocation();
    const hideFooter = location.pathname === '/dashboard';

    return (
        <>
            <Navbar />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/jobs" element={<Jobs />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/post/application/:jobId"
                    element={<PostApplication />} />
                <Route path="/register" element={<Register />} />
                <Route path="/login" element={<Login />} />
                <Route path="*" element={<NotFound />} />
            </Routes>
            {!hideFooter && <Footer />}
            <ToastContainer position="top-right" theme="dark" />
        </>
    );
};

const App = () => {
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(getUser());
    }, [])

    return (
        <Router>
            <AppContent />
        </Router>
    )
}

export default App
