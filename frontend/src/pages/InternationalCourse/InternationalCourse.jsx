
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";

import InternationalHero from "../../components/InternationalCourse/InternationalHero";
import InternationalCourseOverview from "../../components/InternationalCourse/InternationalCourseOverview";
import InternationalAbout from "../../components/InternationalCourse/InternationalAbout";
import InternationalAdmissionsSupport from "../../components/InternationalCourse/InternationalAdmissionsSupport";
import InternationalVisaSupport from "../../components/InternationalCourse/InternationalVisaSupport";
import InternationalEntryRequirements from "../../components/InternationalCourse/InternationalEntryRequirements";
import InternationalAccommodation from "../../components/InternationalCourse/InternationalAccommodation";
import InternationalCampus from "../../components/InternationalCourse/InternationalCampus";
import FAQ from "../../components/FAQ/FAQ";
import InternationalContact from "../../components/InternationalCourse/InternationalContact";

function InternationalCourse() {
    return (
        <>
            <Header />

            <main className="international-course-page">
                <InternationalHero />
                <InternationalCourseOverview />
                <InternationalAbout />
                <InternationalAdmissionsSupport />
                <InternationalVisaSupport />
                <InternationalEntryRequirements />
                <InternationalAccommodation />
                <InternationalCampus />
                <FAQ type="international" />
                <InternationalContact />
                
            </main>

            <Footer />
        </>
    );
}

export default InternationalCourse;
