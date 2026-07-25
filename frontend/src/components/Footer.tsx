import { Link } from "react-router-dom";

import HeaderLogo from "../assets/images/logo.png";
import FooterCallData from "../assets/images/footer/call-data.svg";
import FooterMailData from "../assets/images/footer/mail-data.svg";
import FooterLocationData from "../assets/images/footer/location-data.svg";
const Footer = () => {
    return (
        <>
            <div className="footer" id="footer">
                <div className="container">
                    <div className="footer-main justify-content-between align-items-start row">
                        {/* Left Section */}
                        <div className="col-xl-3 col-lg-6 col-md-6 col-sm-12">
                            <div className="left-main-footer">
                                <Link to="/" className="logo-data">
                                    <img
                                        src={HeaderLogo}
                                        alt="IP Global Services"
                                    />
                                </Link>

                                <p className="main-footer-desc">
                                    Secure, scalable technology solutions across
                                    IT, cloud, cybersecurity, data centres and
                                    telecom.
                                </p>

                                <p className="social-footer">Follow Us</p>

                                <div className="footer-social">
                                    <a
                                        href="https://www.linkedin.com/"
                                        target="_blank"
                                        rel="noreferrer"
                                        className="social-data-footer"
                                        aria-label="LinkedIn"
                                    >
                                        <i className="ri-linkedin-fill"></i>
                                    </a>

                                    <a
                                        href="https://www.youtube.com/"
                                        target="_blank"
                                        rel="noreferrer"
                                        className="social-data-footer"
                                        aria-label="YouTube"
                                    >
                                        <i className="ri-youtube-fill"></i>
                                    </a>

                                    <a
                                        href="https://www.facebook.com/"
                                        target="_blank"
                                        rel="noreferrer"
                                        className="social-data-footer"
                                        aria-label="Facebook"
                                    >
                                        <i className="ri-facebook-fill"></i>
                                    </a>

                                    <a
                                        href="https://www.instagram.com/"
                                        target="_blank"
                                        rel="noreferrer"
                                        className="social-data-footer"
                                        aria-label="Instagram"
                                    >
                                        <i className="ri-instagram-line"></i>
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* Middle Section */}
                        <div className="col-xl-6 col-lg-12 col-md-12 col-sm-12">
                            <div className="row data-center-footer">
                                {/* Company */}
                                <div className="col-xl-4 col-lg-4 col-md-4 col-sm-6 data-sponch-footer">
                                    <div className="line-footer-center">
                                        <p className="center-footer-title">
                                            Company
                                        </p>

                                        <ul className="footer-ul">
                                            <li className="footer-li">
                                                <Link to="#">
                                                    About IPGS
                                                </Link>
                                            </li>

                                            <li className="footer-li">
                                                <Link to="#">
                                                    Why IPGS
                                                </Link>
                                            </li>

                                            <li className="footer-li">
                                                <Link to="#">
                                                    Industries
                                                </Link>
                                            </li>

                                            <li className="footer-li">
                                                <Link to="#">
                                                    Careers
                                                </Link>
                                            </li>

                                            <li className="footer-li">
                                                <Link to="#">
                                                    Contact Us
                                                </Link>
                                            </li>
                                        </ul>
                                    </div>
                                </div>

                                {/* Capabilities */}
                                <div className="col-xl-4 col-lg-4 col-md-4 col-sm-6 data-sponch-footer">
                                    <div className="line-footer-center">
                                        <p className="center-footer-title">
                                            Capabilities
                                        </p>

                                        <ul className="footer-ul">
                                            <li className="footer-li">
                                                <Link to="#">
                                                    IT Consulting
                                                </Link>
                                            </li>

                                            <li className="footer-li">
                                                <Link to="#">
                                                    Network &amp; Cybersecurity
                                                </Link>
                                            </li>

                                            <li className="footer-li">
                                                <Link to="#">
                                                    Cloud Infrastructure
                                                </Link>
                                            </li>

                                            <li className="footer-li">
                                                <Link to="#">
                                                    Data Centre Services
                                                </Link>
                                            </li>

                                            <li className="footer-li">
                                                <Link to="#">
                                                    Telecom Solutions
                                                </Link>
                                            </li>

                                            <li className="footer-li">
                                                <Link to="#">
                                                    Managed IT Services
                                                </Link>
                                            </li>
                                        </ul>
                                    </div>
                                </div>

                            </div>
                        </div>

                        {/* Right Section */}
                        <div className="col-xl-3 col-lg-6 col-md-6 col-sm-12">
                            <div className="last-main-data">
                                <div className="last-data-footer">
                                    <p className="data-contact-footer">
                                        Contact
                                    </p>

                                    <a
                                        href="mailto:info@ipgs.net"
                                        className="data-flex-footer pt-0"
                                    >
                                        <img
                                            src={FooterMailData}
                                            alt="Email"
                                        />

                                        <p>info@ipgs.net</p>
                                    </a>

                                    <a
                                        href="tel:+441182066657"
                                        className="data-flex-footer"
                                    >
                                        <img
                                            src={FooterCallData}
                                            alt="Phone"
                                        />

                                        <p>+44 (0) 118 206 6657</p>
                                    </a>

                                    <div className="data-flex-footer">
                                        <img
                                            src={FooterLocationData}
                                            alt="Locations"
                                        />

                                        <p>
                                            United Kingdom · India · UAE ·
                                            Poland · Australia
                                        </p>
                                    </div>
                                </div>

                                <Link
                                    to="#"
                                    className="data-appoint"
                                >
                                    <p>IP Global Services</p>

                                    
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Copyright */}
                    <div className="copy-right">
                        <p className="dato-copy">
                            © 2026{" "}
                            <Link to="/">
                                IP Global Services
                            </Link>
                            . All Rights Reserved.
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Footer;