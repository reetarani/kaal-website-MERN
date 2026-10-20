import { useState, useEffect } from "react";
import "./Header.css";

function Header() {

    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isCoursesOpen, setIsCoursesOpen] = useState(false);
    const [isHeaderVisible, setIsHeaderVisible] = useState(true);


    /* =========================================
       MOBILE MENU
    ========================================= */

    const toggleMenu = () => {
        setIsMenuOpen((prev) => {

            const nextState = !prev;

            // If main menu is being closed,
            // also close Courses submenu
            if (!nextState) {
                setIsCoursesOpen(false);
            }

            return nextState;
        });
    };


    const closeMenu = () => {
        setIsMenuOpen(false);
        setIsCoursesOpen(false);
    };


    /* =========================================
       COURSES MOBILE SUBMENU
    ========================================= */

    const toggleCourses = (e) => {

        e.preventDefault();
        e.stopPropagation();

        setIsCoursesOpen((prev) => !prev);
    };


    /* =========================================
       HIDE HEADER ON SCROLL DOWN
       SHOW HEADER ON SCROLL UP
    ========================================= */

    useEffect(() => {

        let lastScrollY = window.scrollY;

        const handleScroll = () => {

            const currentScrollY = window.scrollY;


            // Always show header at the very top
            if (currentScrollY <= 10) {

                setIsHeaderVisible(true);

                lastScrollY = currentScrollY;

                return;
            }


            // Scrolling down
            if (currentScrollY > lastScrollY) {

                setIsHeaderVisible(false);

                // Close mobile menu when scrolling down
                setIsMenuOpen(false);
                setIsCoursesOpen(false);
            }


            // Scrolling up
            else if (currentScrollY < lastScrollY) {

                setIsHeaderVisible(true);
            }


            lastScrollY = currentScrollY;
        };


        window.addEventListener("scroll", handleScroll, {
            passive: true,
        });


        return () => {
            window.removeEventListener("scroll", handleScroll);
        };

    }, []);


    return (

        <header
            className={`site-header ${
                isHeaderVisible
                    ? "header-visible"
                    : "header-hidden"
            }`}
        >

            {/* =========================================
                HEADER CONTAINER
            ========================================= */}

            <div className="header-container">


                {/* =========================================
                    LOGO
                ========================================= */}

                <a
                    href="/"
                    className="site-logo"
                    onClick={closeMenu}
                >
                    <img
                        src="/images/kaal-logo.png"
                        alt="Kaal Academy of Audio and Lights"
                    />
                </a>


                {/* =========================================
                    DESKTOP NAVIGATION
                ========================================= */}

                <nav className="main-navigation">


                    {/* Courses */}

                    <div className="courses-menu">

                        <a
                            href="#"
                            className="courses-link"
                            onClick={(e) => e.preventDefault()}
                        >

                            <span>
                                Courses
                            </span>

                            <span className="dropdown-arrow"></span>

                        </a>


                        {/* Courses Dropdown */}

                        <div className="courses-dropdown">

                            <a href="#">
                                Pro Audio Course
                            </a>

                            <a href="#">
                                Pro Light Course
                            </a>

                            <a href="#">
                                Pro visual Course
                            </a>

                        </div>

                    </div>


                    {/* Navigation Links */}

                    <a href="/placements">
                        Placements
                    </a>

                    <a href="/faculty">
                        Faculty
                    </a>

                    <a href="/campus-experience">
                        Campus Experience
                    </a>

                    <a href="/student">
                        Students
                    </a>

                    <a href="/alumni">
                        Alumni
                    </a>

                    <a href="/contact">
                        Get in Touch
                    </a>

                </nav>


                {/* =========================================
                    HEADER RIGHT
                ========================================= */}

                <div className="header-right">


                    {/* =========================================
                        INTERNATIONAL STUDENTS
                    ========================================= */}

                    <a
                        href="/international-course"
                        className="international-button"
                    >

                        <span className="international-icon">
                            <img
                                src="/images/international.svg"
                                alt=""
                                aria-hidden="true"
                            />
                        </span>


                        <strong>
                            International Students
                        </strong>


                        <span className="international-arrow">
                            ↗
                        </span>

                    </a>


                    {/* =========================================
                        GOVERNMENT / ACCREDITATION LOGO
                    ========================================= */}

                    <div className="govt-logo">

                        <img
                            src="/images/govt-logo.jpg"
                            alt="Government and accreditation partners"
                        />

                    </div>


                    {/* =========================================
                        MOBILE HAMBURGER
                    ========================================= */}

                    <button
                        type="button"
                        className={`mobile-menu-button ${
                            isMenuOpen ? "active" : ""
                        }`}
                        onClick={toggleMenu}
                        aria-label={
                            isMenuOpen
                                ? "Close navigation menu"
                                : "Open navigation menu"
                        }
                        aria-expanded={isMenuOpen}
                    >

                        <span></span>
                        <span></span>
                        <span></span>

                    </button>

                </div>

            </div>


            {/* =========================================
                MOBILE MENU
            ========================================= */}

            <div
                className={`mobile-menu ${
                    isMenuOpen
                        ? "mobile-menu-open"
                        : ""
                }`}
            >

                <div className="mobile-menu-inner">


                    {/* =====================================
                        COURSES
                    ===================================== */}

                    <div className="mobile-courses">

                        {/* Courses row */}
                        <div
                            className="mobile-courses-row"
                            onClick={toggleCourses}
                            role="button"
                            tabIndex={0}
                            onKeyDown={(e) => {
                                if (e.key === "Enter" || e.key === " ") {
                                    e.preventDefault();
                                    toggleCourses();
                                }
                            }}
                            aria-expanded={isCoursesOpen}
                        >

                            <span className="mobile-courses-title">
                                Courses
                            </span>

                            {/* Arrow */}
                            <span
                                className={`mobile-courses-arrow ${
                                    isCoursesOpen
                                        ? "mobile-courses-arrow-open"
                                        : ""
                                }`}
                                aria-hidden="true"
                            >
                                <span></span>
                            </span>

                        </div>


                        {/* =================================
                            COURSES SUBMENU
                        ================================= */}
                        <div
                            className={`mobile-course-links ${
                                isCoursesOpen
                                    ? "mobile-course-links-open"
                                    : ""
                            }`}
                        >

                            <a
                                href="#"
                                onClick={closeMenu}
                            >
                                Pro Audio Course
                            </a>

                            <a
                                href="#"
                                onClick={closeMenu}
                            >
                                Pro Light Course
                            </a>

                            <a
                                href="#"
                                onClick={closeMenu}
                            >
                                Pro Visual Course
                            </a>

                        </div>

                    </div>


                    {/* =====================================
                        OTHER LINKS
                    ===================================== */}

                    <a
                        href="/placements"
                        onClick={closeMenu}
                    >
                        Placements
                    </a>

                    <a
                        href="/faculty"
                        onClick={closeMenu}
                    >
                        Faculty
                    </a>

                    <a
                        href="/campus-experience"
                        onClick={closeMenu}
                    >
                        Campus Experience
                    </a>

                    <a
                        href="/student"
                        onClick={closeMenu}
                    >
                        Students
                    </a>

                    <a
                        href="/alumni"
                        onClick={closeMenu}
                    >
                        Alumni
                    </a>

                    <a
                        href="/contact"
                        onClick={closeMenu}
                    >
                        Get in Touch
                    </a>


                </div>

            </div>

        </header>
    );
}

export default Header;