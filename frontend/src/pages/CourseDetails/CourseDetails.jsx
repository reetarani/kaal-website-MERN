import Header from "../../components/Header/Header";
import CourseHero from "../../components/CourseHero/CourseHero";
import CourseInfo from "../../components/CourseInfo/CourseInfo";
import Footer from "../../components/Footer/Footer";
import GetInTouch from "../../components/GetInTouch/GetInTouch";
import CourseOverview from "../../components/CourseOverview/CourseOverview";
import CourseStructure from "../../components/CourseStructure/CourseStructure";
import EntryRequirements from "../../components/EntryRequirements/EntryRequirements";
import Certification from "../../components/Certification/Certification";
import CareerPaths from "../../components/CareerPaths/CareerPaths";
import KaalInAction from "../../components/KaalInAction/KaalInAction";
import FAQ from "../../components/FAQ/FAQ";


import "./CourseDetails.css";

function CourseDetails() {

    return (
        <div className="course-details-page">

            <Header />

            <CourseHero />

            <CourseInfo />

            <CourseOverview />

            <EntryRequirements />

            <CourseStructure />

            <Certification />

            <CareerPaths />

            <KaalInAction />

            <FAQ />

            <GetInTouch />

            <Footer />

        </div>
    );
}

export default CourseDetails;