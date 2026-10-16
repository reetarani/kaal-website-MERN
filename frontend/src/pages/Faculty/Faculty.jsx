
import Header from "../../components/Header/header.jsx";
import Footer from "../../components/Footer/Footer.jsx";
import JoinTeamSection from "../../components/Contact/JoinTeamSection";
import FacultyHero from "../../components/Faculty/FacultyHero";
import FacultyMembers from "../../components/Faculty/FacultyMembers";
import IndustryMentors from "../../components/Faculty/IndustryMentors";
import "./Faculty.css";

function Faculty() {
    return (
        <>
        <Header />

            <main className="faculty-page">
                <FacultyHero />
                <FacultyMembers />
                <IndustryMentors />

            </main>
        <JoinTeamSection />
        <Footer />
        </>
    );
}

export default Faculty;

