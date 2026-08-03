
import { Link } from "react-router-dom";
import CallIconSvg from "../assets/images/prosess/call-icon.svg";
import ProcessSec from "../components/ProcessSec.tsx";
import Blog from "../components/Blog.tsx";
// import BannerLogoSvg from "../assets/images/banner-icon.png";




// ---- Component ----
const Home1: React.FC = () => {
    return (
        <>
            {/* ========== HERO / SLIDER ========== */}
            
{/* ========== STATIC HERO BANNER ========== */}
{/* ========== FULL-SCREEN STATIC HERO BANNER ========== */}
<section className="ipgs-static-banner">
    {/* CSS grid decoration */}
    <div
        className="ipgs-banner-grid"
        aria-hidden="true"
    />

    {/* Background glow */}
    <div
        className="ipgs-banner-glow"
        aria-hidden="true"
    />

    <div className="container ipgs-banner-container">
        <div className="data-hero-home ipgs-banner-content">
            {/* <p className="ipgs-banner-eyebrow">
                IT <span>•</span> CLOUD <span>•</span>
                SECURITY <span>•</span> TELECOM
            </p> */}

            <h1 className="home-hero-title ipgs-banner-title">
                One Technology Partner.
                <span>Built for What’s Next.</span>
            </h1>

            {/* <p className="home-desc-made ipgs-banner-description">
                IP Global Services designs, delivers and manages secure,
                scalable technology solutions that help businesses stay
                connected, operate efficiently and grow with confidence.
            </p> */}

            <div className="ipgs-banner-actions">
                <Link
                    to="#"
                    className="button d-inline-flex"
                >
                    <span className="btn-text">
                        Explore Our Capabilities
                    </span>
                </Link>

                <Link
                    to="#"
                    className="ipgs-secondary-button d-inline-flex"
                >
                    <span>Talk to an Expert</span>
                </Link>
            </div>

            {/* <p className="ipgs-banner-supporting">
                Supporting businesses across the United Kingdom, India,
                UAE, Poland and Australia.
            </p> */}
        </div>
    </div>

    {/* Crops the existing logo and displays only its icon */}
    {/* <div
        className="ipgs-banner-logo-mark"
        aria-hidden="true"
    >
        <img src={BannerLogoSvg} alt="" />
    </div> */}
</section>



    {/* ========== ONE TECHNOLOGY PARTNER ========== */}
<section className="ipgs-partner-section">
    <div className="container">
        <div className="row align-items-start ipgs-partner-row">
            {/* Left Content */}
            <div className="col-xl-5 col-lg-5">
                <div className="ipgs-partner-content">
                    <div className="ipgs-section-label">
                        <span className="ipgs-label-dot"></span>
                        <p>One Technology Partner</p>
                    </div>

                    <h2 className="ipgs-partner-title">
                        From Technology Strategy
                        <span>to Everyday Operations</span>
                    </h2>

                    <p className="ipgs-partner-description">
                        Modern businesses should not have to coordinate multiple
                        disconnected technology providers.
                    </p>

                    <p className="ipgs-partner-description">
                        IP Global Services brings IT consulting, cloud infrastructure,
                        networking, cybersecurity, data centre, telecom and managed
                        services together through one experienced delivery team.
                    </p>

                    <p className="ipgs-partner-description">
                        We support organisations across the complete technology
                        lifecycle—from understanding current challenges and designing
                        the right solution to implementation, management and continuous
                        improvement.
                    </p>

                    <Link
                        to="#"
                        className="ipgs-partner-button"
                    >
                        <span>Discover IPGS</span>
                        <i className="ri-arrow-right-line"></i>
                    </Link>
                </div>
            </div>

            {/* Right Steps */}
            <div className="col-xl-7 col-lg-7">
                <div className="ipgs-technology-steps">
                    {/* Assess */}
                    <article className="ipgs-technology-step">
                        <div className="ipgs-step-top">
                            <span className="ipgs-step-number">01</span>

                            <span className="ipgs-step-icon">
                                <i className="ri-search-eye-line"></i>
                            </span>
                        </div>

                        <h3>Assess</h3>

                        <p>
                            We evaluate your current technology environment,
                            business requirements, risks and opportunities.
                        </p>
                    </article>

                    {/* Design */}
                    <article className="ipgs-technology-step">
                        <div className="ipgs-step-top">
                            <span className="ipgs-step-number">02</span>

                            <span className="ipgs-step-icon">
                                <i className="ri-draft-line"></i>
                            </span>
                        </div>

                        <h3>Design</h3>

                        <p>
                            We create secure, scalable technology solutions aligned
                            with your operational and growth objectives.
                        </p>
                    </article>

                    {/* Deliver */}
                    <article className="ipgs-technology-step">
                        <div className="ipgs-step-top">
                            <span className="ipgs-step-number">03</span>

                            <span className="ipgs-step-icon">
                                <i className="ri-tools-line"></i>
                            </span>
                        </div>

                        <h3>Deliver</h3>

                        <p>
                            Our specialists implement and integrate solutions
                            through structured planning and controlled execution.
                        </p>
                    </article>

                    {/* Operate */}
                    <article className="ipgs-technology-step">
                        <div className="ipgs-step-top">
                            <span className="ipgs-step-number">04</span>

                            <span className="ipgs-step-icon">
                                <i className="ri-settings-3-line"></i>
                            </span>
                        </div>

                        <h3>Operate</h3>

                        <p>
                            We monitor, maintain and optimise your technology
                            environment for continued reliability and performance.
                        </p>
                    </article>
                </div>
            </div>
        </div>
    </div>
</section>

        
            
            {/* ========== PROCESS ========== */}
            <div className="work-data about-data">
                <div className="container">
                    <div className="success-detail ">
                        <div className="box-data-design">
                            <div className="dot-data" />
                            <p className="title-font">OUR CAPABILITIES</p>
                        </div>
                        <h2 className="title-about">
                           Connected Technology  <span>Solutions</span>
                        </h2>
                    </div>
                    <div className="testimonial-main prosess-main-data row">
                        <ProcessSec />
                    </div>
                    <div className="prosess-call testimonial-main ">
                        <Link to="#" className="button mt-0">
                            <span className="btn-text">Explore All Services</span>
                            
                        </Link>
                        <a href="tel:+44(0) 118 206 6657" className="data-call-proses">
                            <div className="prosess-image">
                                <img src={CallIconSvg} alt="call" />
                            </div>
                            <div className="prosess-call-detail">
                                <p className="prog-main">Talk To Us</p>
                                <p className="mailup">+44(0) 118 206 6657</p>
                            </div>
                        </a>
                    </div>
                </div>
            </div>



            
            
            
            {/* ========== BLOG ========== */}
            <div className="blog-sec">
                <div className="about-data">
                    <div className="container">
                        <div className="success-detail">
                            <div className="box-data-design ">
                                <div className="dot-data" />
                                <p className="title-font">Latest Blog Post</p>
                            </div>
                            <h2 className="title-about ">
                                Ideas for a Changing Technology World 
                            </h2>
                        </div>
                        <div className="row justify-content-center blog-data testimonial-main">
                            <Blog limit={3} />
                        </div>
                    </div>
                </div>
            </div>






            {/* ========== LET'S WORK TOGETHER ========== */}
<section className="ipgs-work-section">
    <div className="container">
        <div className="ipgs-work-wrapper">
            <div className="row align-items-center">
                {/* Left Content */}
                <div className="col-xl-5 col-lg-5">
                    <div className="ipgs-work-content">
                        <div className="ipgs-work-label">
                            <span></span>
                            Let’s Work Together
                        </div>

                        <h2>
                            Ready to Strengthen
                            <span>Your Technology?</span>
                        </h2>

                        <p>
                            Talk to our team about your IT, cloud,
                            cybersecurity, data centre or telecom requirements.
                        </p>

                        <div className="ipgs-work-contact">
                            <div className="ipgs-work-contact-icon">
                                <i className="ri-mail-line"></i>
                            </div>

                            <div>
                                <span>Email our team</span>

                                <a href="mailto:info@ipglobalservices.com">
                                    info@ipglobalservices.com
                                </a>
                            </div>
                        </div>

                        <div className="ipgs-work-contact">
                            <div className="ipgs-work-contact-icon">
                                <i className="ri-customer-service-2-line"></i>
                            </div>

                            <div>
                                <span>Speak with an expert</span>

                                <a href="tel:+44(0) 118 206 6657">
                                    +44(0) 118 206 6657
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Form */}
                <div className="col-xl-7 col-lg-7">
                    <div className="ipgs-work-form-box">
                        <div className="ipgs-work-form-heading">
                            <span>Start a conversation</span>

                            <h3>Tell us about your requirements</h3>
                        </div>

                        <form
                            className="ipgs-work-form"
                            onSubmit={(event) => event.preventDefault()}
                        >
                            <div className="row">
                                <div className="col-md-6">
                                    <div className="ipgs-form-group">
                                        <label htmlFor="work-name">
                                            Full Name
                                        </label>

                                        <input
                                            type="text"
                                            id="work-name"
                                            name="name"
                                            placeholder="Enter your name"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="col-md-6">
                                    <div className="ipgs-form-group">
                                        <label htmlFor="work-company">
                                            Company Name
                                        </label>

                                        <input
                                            type="text"
                                            id="work-company"
                                            name="company"
                                            placeholder="Enter company name"
                                        />
                                    </div>
                                </div>

                                <div className="col-md-6">
                                    <div className="ipgs-form-group">
                                        <label htmlFor="work-email">
                                            Business Email
                                        </label>

                                        <input
                                            type="email"
                                            id="work-email"
                                            name="email"
                                            placeholder="Enter email address"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="col-md-6">
                                    <div className="ipgs-form-group">
                                        <label htmlFor="work-phone">
                                            Phone Number
                                        </label>

                                        <input
                                            type="tel"
                                            id="work-phone"
                                            name="phone"
                                            placeholder="Enter phone number"
                                        />
                                    </div>
                                </div>

                                <div className="col-12">
                                    <div className="ipgs-form-group">
                                        <label htmlFor="work-service">
                                            Service Required
                                        </label>

                                        <select
                                            id="work-service"
                                            name="service"
                                            defaultValue=""
                                            required
                                        >
                                            <option value="" disabled>
                                                Select a service
                                            </option>

                                            <option value="it-consulting">
                                                IT Consulting
                                            </option>

                                            <option value="network-cybersecurity">
                                                Network &amp; Cybersecurity
                                            </option>

                                            <option value="cloud-infrastructure">
                                                Cloud Infrastructure
                                            </option>

                                            <option value="data-centre">
                                                Data Centre Services
                                            </option>

                                            <option value="telecom">
                                                Telecom Solutions
                                            </option>

                                            <option value="managed-it">
                                                Managed IT Services
                                            </option>

                                            <option value="other">
                                                Other Requirement
                                            </option>
                                        </select>
                                    </div>
                                </div>

                                <div className="col-12">
                                    <div className="ipgs-form-group">
                                        <label htmlFor="work-message">
                                            How Can We Help?
                                        </label>

                                        <textarea
                                            id="work-message"
                                            name="message"
                                            rows={4}
                                            placeholder="Briefly tell us about your technology requirements"
                                            required
                                        ></textarea>
                                    </div>
                                </div>

                                <div className="col-12">
                                    <div className="ipgs-form-actions">
                                        <button
                                            type="submit"
                                            className="ipgs-work-primary-button"
                                        >
                                            <span>Talk to an Expert</span>
                                            <i className="ri-arrow-right-line"></i>
                                        </button>

                                        <Link
                                            to="#"
                                            className="ipgs-work-secondary-button"
                                        >
                                            <span>Contact Us</span>
                                            <i className="ri-arrow-right-up-line"></i>
                                        </Link>
                                    </div>

                                    <p className="ipgs-form-note">
                                        By submitting this form, you agree to
                                        be contacted about your enquiry.
                                    </p>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>
        </>
    );
};
export default Home1;
