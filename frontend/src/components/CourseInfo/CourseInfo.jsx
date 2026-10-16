import {
    useEffect,
    useLayoutEffect,
    useRef,
    useState,
} from "react";

import "./CourseInfo.css";

const tabs = [
    {
        id: "overview",
        label: "OVERVIEW",
        target: "course-overview",
    },
    {
        id: "entry",
        label: "ENTRY REQUIREMENTS",
        target: "entry-requirements",
    },
    {
        id: "structure",
        label: "COURSE STRUCTURE",
        target: "course-structure",
    },
    {
        id: "certification",
        label: "CERTIFICATION",
        target: "certification",
    },
    {
        id: "student-life",
        label: "STUDENT LIFE",
        target: "student-life",
    },
    {
        id: "apply",
        label: "APPLY NOW",
        target: "apply-now",
    },
];

function CourseInfo() {
    const [activeTab, setActiveTab] = useState("overview");
    const [tabsSticky, setTabsSticky] = useState(false);
    const [tabsVisible, setTabsVisible] = useState(true);

    // =========================================================
    // REFS
    // =========================================================

    const tabsContainerRef = useRef(null);
    const tabsOriginalTopRef = useRef(0);
    const lastScrollYRef = useRef(0);

    // =========================================================
    // GET ORIGINAL TABS POSITION
    // =========================================================

    useLayoutEffect(() => {
        const updateTabsPosition = () => {
            if (!tabsContainerRef.current) return;

            const rect =
                tabsContainerRef.current.getBoundingClientRect();

            tabsOriginalTopRef.current =
                rect.top + window.scrollY;
        };

        updateTabsPosition();

        window.addEventListener(
            "resize",
            updateTabsPosition
        );

        return () => {
            window.removeEventListener(
                "resize",
                updateTabsPosition
            );
        };
    }, []);

    // =========================================================
    // TAB CLICK
    // =========================================================

    const handleTabClick = (tab) => {
        setActiveTab(tab.id);

        const section = document.getElementById(
            tab.target
        );

        if (!section) return;

        const headerHeight =
            window.innerWidth <= 700 ? 92 : 96;

        const tabsHeight =
            window.innerWidth <= 700 ? 52 : 77;

        const extraSpace = 15;

        const sectionPosition =
            section.getBoundingClientRect().top +
            window.scrollY -
            headerHeight -
            tabsHeight -
            extraSpace;

        window.scrollTo({
            top: Math.max(sectionPosition, 0),
            behavior: "smooth",
        });
    };

    // =========================================================
    // STICKY TABS + SHOW / HIDE ON SCROLL
    // =========================================================

    useEffect(() => {
        lastScrollYRef.current = window.scrollY;

        const handleScroll = () => {
            const currentScrollY = window.scrollY;

            const headerHeight =
                window.innerWidth <= 700 ? 92 : 96;

            const tabsStartPosition =
                tabsOriginalTopRef.current -
                headerHeight;

            // =================================================
            // FIND STUDENT LIFE SECTION
            // This is the END of the course tab navigation.
            // =================================================

            const studentLifeSection =
                document.getElementById("student-life");

            let courseTabsEndPosition = Infinity;

            if (studentLifeSection) {
                const studentLifeRect =
                    studentLifeSection.getBoundingClientRect();

                courseTabsEndPosition =
                    studentLifeRect.bottom +
                    window.scrollY;
            }

            // =================================================
            // BEFORE COURSE TABS
            // =================================================

            if (
                currentScrollY < tabsStartPosition
            ) {
                setTabsSticky(false);
                setTabsVisible(true);

                lastScrollYRef.current =
                    currentScrollY;

                return;
            }

            // =================================================
            // AFTER STUDENT LIFE
            // =================================================

            if (
                currentScrollY >=
                courseTabsEndPosition
            ) {
                // Stop sticky navigation
                setTabsSticky(false);

                // Hide the tabs completely
                setTabsVisible(false);

                // Remove active tab
                setActiveTab(null);

                lastScrollYRef.current =
                    currentScrollY;

                return;
            }

            // =================================================
            // COURSE CONTENT AREA
            // =================================================

            setTabsSticky(true);

            // =================================================
            // ALWAYS SHOW NEAR TOP
            // =================================================

            if (currentScrollY <= 100) {
                setTabsVisible(true);

                lastScrollYRef.current =
                    currentScrollY;

                return;
            }

            // =================================================
            // SCROLL DOWN = HIDE
            // SCROLL UP = SHOW
            // =================================================

            if (
                currentScrollY >
                lastScrollYRef.current
            ) {
                setTabsVisible(false);
            } else if (
                currentScrollY <
                lastScrollYRef.current
            ) {
                setTabsVisible(true);
            }

            lastScrollYRef.current =
                currentScrollY;
        };

        window.addEventListener(
            "scroll",
            handleScroll,
            {
                passive: true,
            }
        );

        handleScroll();

        return () => {
            window.removeEventListener(
                "scroll",
                handleScroll
            );
        };
    }, []);

    // =========================================================
    // ACTIVE TAB BASED ON CURRENT SECTION
    // =========================================================

    useEffect(() => {
        const handleActiveSection = () => {
            const studentLifeSection =
                document.getElementById("student-life");

            // -----------------------------------------------
            // If Student Life exists and we are below it,
            // no tab should be active.
            // -----------------------------------------------

            if (studentLifeSection) {
                const studentLifeBottom =
                    studentLifeSection.getBoundingClientRect()
                        .bottom +
                    window.scrollY;

                if (
                    window.scrollY >=
                    studentLifeBottom
                ) {
                    setActiveTab(null);
                    return;
                }
            }

            const scrollPosition =
                window.scrollY + 180;

            let currentTab = null;

            // -----------------------------------------------
            // Only course sections before / including
            // Student Life participate in active state.
            // -----------------------------------------------

            const activeTabs = tabs.filter(
                (tab) =>
                    tab.id !== "apply"
            );

            activeTabs.forEach((tab) => {
                const section =
                    document.getElementById(
                        tab.target
                    );

                if (!section) return;

                if (
                    scrollPosition >=
                    section.offsetTop
                ) {
                    currentTab = tab.id;
                }
            });

            // -----------------------------------------------
            // If we haven't reached any section yet,
            // default to overview.
            // -----------------------------------------------

            if (currentTab === null) {
                currentTab = "overview";
            }

            setActiveTab(currentTab);
        };

        window.addEventListener(
            "scroll",
            handleActiveSection,
            {
                passive: true,
            }
        );

        handleActiveSection();

        return () => {
            window.removeEventListener(
                "scroll",
                handleActiveSection
            );
        };
    }, []);

    // =========================================================
    // JSX
    // =========================================================

    return (
        <section className="course-info-section">

            {/* =================================================
                COURSE INFO CARD
            ================================================= */}

            <div className="course-info-card">

                {/* =============================================
                    SCHEDULE
                ============================================= */}

                <div className="course-info-block schedule-block">

                    <div className="course-info-label">
                        <span>
                            COURSE SCHEDULE
                        </span>
                    </div>

                    <div className="schedule-items">

                        {/* 1 */}
                        <div className="schedule-item">

                            <div className="schedule-icon">
                                <span className="clock-svg"></span>
                            </div>

                            <div>
                                <strong>
                                    04 January 2027
                                </strong>

                                <small>
                                    Evening
                                </small>
                            </div>

                        </div>

                        {/* 2 */}
                        <div className="schedule-item">

                            <div className="schedule-icon">
                                <span className="clock-svg"></span>
                            </div>

                            <div>
                                <strong>
                                    5 Days / Week
                                </strong>

                                <small>
                                    Monday – Friday
                                </small>
                            </div>

                        </div>

                        {/* 3 */}
                        <div className="schedule-item">

                            <div className="schedule-icon">
                                <span className="clock-svg"></span>
                            </div>

                            <div>
                                <strong>
                                    05:00 PM – 9:00 PM
                                </strong>

                                <small>
                                    Class hours
                                </small>
                            </div>

                        </div>

                        {/* 4 */}
                        <div className="schedule-item">

                            <div className="schedule-icon">
                                <span className="clock-svg"></span>
                            </div>

                            <div>
                                <strong>
                                    Industry Internship
                                </strong>

                                <small>
                                    Hands-on experience
                                </small>
                            </div>

                        </div>

                    </div>

                </div>

                {/* =============================================
                    ELIGIBILITY
                ============================================= */}

                <div className="course-info-block eligibility-block">

                    <div className="course-info-label">

                        <span className="eligibility-icon">
                            <span className="graduate-svg"></span>
                        </span>

                        <span>
                            ELIGIBILITY
                        </span>

                    </div>

                    <div className="eligibility-content">

                        <div>

                            <h3>
                                Grade 12 or equivalent
                            </h3>

                            <p>
                                Basics of English, Maths &amp; Science
                            </p>

                        </div>

                    </div>

                </div>

                {/* =============================================
                    AVAILABLE AT
                ============================================= */}

                <div className="course-info-block">

                    <div className="course-info-label">
                        <span>
                            AVAILABLE AT
                        </span>
                    </div>

                    <h3 className="course-green">
                        Bengaluru
                    </h3>

                    <p>
                        KAAL Campus
                    </p>

                </div>

                {/* =============================================
                    DURATION
                ============================================= */}

                <div className="course-info-block">

                    <div className="course-info-label">
                        <span>
                            DURATION
                        </span>
                    </div>

                    <h3>
                        9 Months
                    </h3>

                    <p>
                        Full-time
                    </p>

                </div>

            </div>

            {/* =================================================
                COURSE TABS
            ================================================= */}

            <div
                ref={tabsContainerRef}
                className="course-tabs-container"
            >

                <div
                    className={[
                        "course-tabs",

                        tabsSticky
                            ? "course-tabs-sticky"
                            : "",

                        tabsVisible
                            ? "course-tabs-show"
                            : "course-tabs-hide",
                    ]
                        .filter(Boolean)
                        .join(" ")}
                >

                    {tabs.map((tab) => (

                        <button
                            key={tab.id}
                            type="button"
                            className={
                                activeTab === tab.id
                                    ? "active"
                                    : ""
                            }
                            onClick={() =>
                                handleTabClick(tab)
                            }
                        >
                            {tab.label}
                        </button>

                    ))}

                </div>

            </div>

        </section>
    );
}

export default CourseInfo;