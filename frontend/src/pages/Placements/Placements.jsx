
import Header from "../../components/Header/header.jsx";
import Footer from "../../components/Footer/Footer.jsx";
import GetInTouch from "../../components/GetInTouch/GetInTouch";
import PlacementHero from "../../components/placements/PlacementHero";
import CareerPathways from "../../components/placements/CareerPathways";
import IndustryPartners from "../../components/IndustryPartners/IndustryPartners.jsx";
import StudentStories from "../../components/StudentStories/StudentStories";
import IndustryGrowth from "../../components/IndustryGrowth/IndustryGrowth";
import FAQ from "../../components/FAQ/FAQ";

function Placements() {
    return (
        <>
            <Header />

            <main className="placements-page">
                <PlacementHero />
                <CareerPathways />
                <IndustryPartners />
                <StudentStories />
                <IndustryGrowth />
                <FAQ type="placement" />
            </main>
            <GetInTouch />
            <Footer />
        </>
    );
}

export default Placements;
