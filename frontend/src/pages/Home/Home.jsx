import Header from "../../components/Header/Header";
import Hero from "../../components/Hero/Hero";
import Partners from "../../components/Partners/Partners";
import Courses from "../../components/Courses/Courses";
import BuiltForArtists from "../../components/BuiltForArtists/BuiltForArtists";
import BulletinBoard from "../../components/BulletinBoard/BulletinBoard";
import Testimonials from "../../components/Testimonials/Testimonials";
import AccessPass from "../../components/AccessPass/AccessPass";
import IndustryStats from "../../components/IndustryStats/IndustryStats";
import GetInTouch from "../../components/GetInTouch/GetInTouch";
import Footer from "../../components/Footer/Footer";

import "./Home.css";

function Home() {
    return (
        <div className="home-page">
            <Header />

            <main>
                <Hero />
                <Partners />
                <Courses />
                <BuiltForArtists />
                <BulletinBoard />
                <Testimonials />
                <AccessPass />
                <IndustryStats />
                <GetInTouch />
                <Footer />
            </main>
        </div>
    );
}

export default Home;