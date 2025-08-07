import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../style/Header.scss'
import Profile from '../assets/Profile.jpeg'
import {
    Twitter,
    Facebook,
    Instagram,
    MessageCircle,
    Linkedin,
    Home,
    User,
    FileText,
    Images,
    Server,
    Mail,
    Menu,
    X
} from 'lucide-react';

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState(null);
    const location = useLocation();

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const toggleDropdown = (index) => {
        setActiveDropdown(activeDropdown === index ? null : index);
    };

    const closeMenu = () => {
        setIsMenuOpen(false);
        setActiveDropdown(null);
    };

    const isActive = (path) => {
        if (path === '#hero' || path === '/') {
            return location.pathname === '/' || location.hash === '#hero';
        }
        return location.hash === path || location.pathname === path;
    };

    return (
        <header id="header" className={`header dark-background d-flex flex-column ${isMenuOpen ? 'header-show' : ''}`}>
            <div
                className="header-toggle d-xl-none"
                onClick={toggleMenu}
                style={{ cursor: 'pointer' }}
            >
                {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </div>

            <div className="profile-img">
                <img
                    src={Profile}
                    alt="Profile"
                    className="img-fluid rounded-circle"
                />
            </div>

            <Link
                href="index.html"
                className="logo d-flex align-items-center justify-content-center"
            >
                {/* Uncomment the line below if you also wish to use an image logo */}
                {/* <img src="assets/img/logo.png" alt="Logo" /> */}
                <h1 className="sitename">Solanki Devraj</h1>
            </Link>

            <div className="social-links text-center">
                <a href="#" className="twitter icons">
                    <Twitter size={18} />
                </a>
                <a href="#" className="facebook icons">
                    <Facebook size={18} />
                </a>
                <a href="#" className="instagram icons">
                    <Instagram size={18} />
                </a>
                <a href="#" className="google-plus icons">
                    <MessageCircle size={18} />
                </a>
                <a href="#" className="linkedin icons">
                    <Linkedin size={18} />
                </a>
            </div>

            <nav id="navmenu" className={`navmenu ${isMenuOpen ? 'mobile-nav-active' : ''}`}>
                <ul>
                    <li>
                        <Link
                            to="/"
                            className={isActive('#hero') || isActive('/') ? 'active' : ''}
                            onClick={closeMenu}
                        >
                            <Home size={16} className="navicon" />Home
                        </Link>
                    </li>
                    <li>
                        <Link
                            to="/about"
                            className={isActive('/about') ? 'active' : ''}
                            onClick={closeMenu}
                        >
                            <User size={16} className="navicon" /> About
                        </Link>
                    </li>
                    <li>
                        <Link
                            to="/resume"
                            className={isActive('/resume') ? 'active' : ''}
                            onClick={closeMenu}
                        >
                            <FileText size={16} className="navicon" /> Resume
                        </Link>
                    </li>
                    <li>
                        <Link
                            to="/portfolio"
                            className={isActive('/portfolio') ? 'active' : ''}
                            onClick={closeMenu}
                        >
                            <Images size={16} className="navicon" /> Portfolio
                        </Link>
                    </li>
                    <li>
                        <Link
                            to="/services"
                            className={isActive('/services') ? 'active' : ''}
                            onClick={closeMenu}
                        >
                            <Server size={16} className="navicon" /> Services
                        </Link>
                    </li>
                    {/* <li className="dropdown">
                        <a
                            href="#"
                            onClick={(e) => {
                                e.preventDefault();
                                toggleDropdown(0);
                            }}
                        >
                            <Menu size={16} className="navicon" />
                            <span>Dropdown</span>
                            <ChevronDown size={14} className="toggle-dropdown" />
                        </a>
                        <ul className={activeDropdown === 0 ? 'dropdown-active' : ''}>
                            <li><a href="#">Dropdown 1</a></li>
                            <li className="dropdown">
                                <a
                                    href="#"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        toggleDropdown(1);
                                    }}
                                >
                                    <span>Deep Dropdown</span>
                                    <ChevronDown size={14} className="toggle-dropdown" />
                                </a>
                                <ul className={activeDropdown === 1 ? 'dropdown-active' : ''}>
                                    <li><a href="#">Deep Dropdown 1</a></li>
                                    <li><a href="#">Deep Dropdown 2</a></li>
                                    <li><a href="#">Deep Dropdown 3</a></li>
                                    <li><a href="#">Deep Dropdown 4</a></li>
                                    <li><a href="#">Deep Dropdown 5</a></li>
                                </ul>
                            </li>
                            <li><a href="#">Dropdown 2</a></li>
                            <li><a href="#">Dropdown 3</a></li>
                            <li><a href="#">Dropdown 4</a></li>
                        </ul>
                    </li> */}
                    <li>
                        <Link
                            to="/contact"
                            className={isActive('/contact') ? 'active' : ''}
                            onClick={closeMenu}
                        >
                            <Mail size={16} className="navicon" /> Contact
                        </Link>
                    </li>
                </ul>
            </nav>
        </header>
    );
}