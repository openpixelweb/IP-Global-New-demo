import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

import LogoSvg from "../assets/images/logo.png";
import BtnImageTwo from "../assets/images/hero/btn-image-two.svg";
import CloseWhiteSvg from "../assets/images/header/close-white.svg";
import CloseSvg from "../assets/images/header/close.svg";

// Menu item type
interface MenuItem {
    title: string;
    link: string;
}

// Menu items data
const menuItems: MenuItem[] = [
    {
        title: "Home",
        link: "/"
    },
    {
        title: "Company",
        link: "/Company"
    },
    {
        title: "Capabilities",
        link: "/Capabilities"
    },
    {
        title: "Industries",
        link: "/Industries"
    },
    {
        title: "Training",
        link: "/Training"
    },
    {
        title: "Insights",
        link: "/Insights"
    },
];

const Header1: React.FC = () => {
    const { pathname } = useLocation();

    const [menuOpen, setMenuOpen] = useState<boolean>(false);
    const [scrollActive, setScrollActive] = useState<boolean>(false);

    // Active menu class
    const isActive = (path: string): string => {
        return pathname === path ? "active" : "";
    };

    // Header scroll class
    useEffect(() => {
        const handleScroll = () => {
            setScrollActive(window.scrollY > 0);
        };

        handleScroll();

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    // Close mobile menu after route changes
    useEffect(() => {
        setMenuOpen(false);
    }, [pathname]);

    return (
        <>
            {/* Desktop Header */}
            <div className="header header1">
                <div
                    className={`design-data ${
                        scrollActive ? "active" : ""
                    }`}
                >
                    <div className="row align-items-center g-0 w-100">
                        {/* Logo - col-md-3 */}
                        <div className="col-5 col-md-3">
                            <Link to="/" className="logo-data">
                                <img src={LogoSvg} alt="logo" />
                            </Link>
                        </div>

                        {/* Menu and Buttons - col-md-9 */}
                        <div className="col-7 col-md-9">
                            <div className="d-flex align-items-center">
                                {/* Desktop Menu */}
                                <ul className="ul-nav">
                                    {menuItems.map((item) => (
                                        <li
                                            className="li-nav"
                                            key={item.link}
                                        >
                                            <Link
                                                to={item.link}
                                                className={`navbar-anchor ${isActive(
                                                    item.link
                                                )}`}
                                            >
                                                {item.title}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>

                                {/* Contact and Mobile Menu Button */}
                                <div className="contact-data">
                                    <Link
                                        to="#"
                                        className="button-design"
                                    >
                                        <span className="btn-text">
                                            Contact Us
                                        </span>

                                        
                                    </Link>

                                   
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <div className={`menu ${menuOpen ? "active" : ""}`}>
                <div className="left-design">
                    <div className="d-flex justify-content-between">
                        <Link
                            to="/"
                            className="logo-data"
                            onClick={() => setMenuOpen(false)}
                        >
                            <img src={LogoSvg} alt="logo" />
                        </Link>

                        <button
                            type="button"
                            className="close-btn docts-responsive"
                            onClick={() => setMenuOpen(false)}
                            aria-label="Close menu"
                        >
                            <span className="data-closed">
                                close
                            </span>

                            <img
                                src={CloseWhiteSvg}
                                alt=""
                            />
                        </button>
                    </div>

                    <div className="data-page">
                        {/* Mobile Direct Links */}
                        <ul className="menu-ul">
                            {menuItems.map((item) => (
                                <li
                                    className="menu-li"
                                    key={item.link}
                                >
                                    <Link
                                        to={item.link}
                                        className={`menu-anhor ${isActive(
                                            item.link
                                        )}`}
                                        onClick={() =>
                                            setMenuOpen(false)
                                        }
                                    >
                                        <p className="text-menu">
                                            {item.title}
                                        </p>
                                    </Link>
                                </li>
                            ))}
                        </ul>

                        {/* Get In Touch */}
                        <div className="data-main-contact">
                            <p className="mex-tilte">
                                Get In Touch
                            </p>

                            <div className="design-call-left">
                                <p>Phone</p>

                                <a
                                    href="tel:+911234567890"
                                    className="call-data-left"
                                >
                                    +1 (234) 567 8899
                                </a>
                            </div>

                            <div className="design-call-left">
                                <p>Email</p>

                                <a
                                    href="mailto:example@gmail.com"
                                    className="call-data-left"
                                >
                                    hello@sunstar.com
                                </a>
                            </div>

                            <div className="design-call-left">
                                <p>Address</p>

                                <a
                                    href="https://www.google.com/maps"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="call-data-left"
                                >
                                    121 Parkview Square St, NY 10012
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Sidebar */}
                <div className="right-design">
                    <button
                        type="button"
                        className="close-btn"
                        onClick={() => setMenuOpen(false)}
                        aria-label="Close menu"
                    >
                        <span className="data-closed">
                            close
                        </span>

                        <img src={CloseSvg} alt="" />
                    </button>

                    <div className="data-contact">
                        <p className="title-get-data">
                            Get In Touch
                        </p>

                        <div className="design-call">
                            <p>Phone</p>

                            <a
                                href="tel:+1234567890"
                                className="call-data"
                            >
                                +1 (234) 567 8899
                            </a>
                        </div>

                        <div className="design-call">
                            <p>Email</p>

                            <a
                                href="mailto:hello@sunstar.com"
                                className="call-data"
                            >
                                hello@sunstar.com
                            </a>
                        </div>

                        <div className="design-call">
                            <p>Address</p>

                            <a
                                href="https://www.google.com/maps"
                                target="_blank"
                                rel="noreferrer"
                                className="call-data"
                            >
                                121 Parkview Square St, NY 10012
                            </a>
                        </div>

                        <div className="design-call">
                            <p>Follow us</p>

                            <div className="social-data-design">
                                <a
                                    href="http://dribbble.com/"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="social-design"
                                >
                                    <i className="ri-dribbble-line"></i>
                                </a>

                                <a
                                    href="https://www.instagram.com/"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="social-design"
                                >
                                    <i className="ri-instagram-line"></i>
                                </a>

                                <a
                                    href="https://www.youtube.com/"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="social-design"
                                >
                                    <i className="ri-youtube-line"></i>
                                </a>

                                <a
                                    href="https://web.whatsapp.com/"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="social-design"
                                >
                                    <i className="ri-whatsapp-line"></i>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Header1;