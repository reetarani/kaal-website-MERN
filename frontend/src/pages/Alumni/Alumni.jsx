
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import AlumniHero from "../../components/Alumni/AlumniHero";
import AlumniForum from "../../components/Alumni/AlumniForum";
import AlumniVideos from "../../components/Alumni/AlumniVideos";
import AlumniAccess from "../../components/Alumni/AlumniAccess";

function Alumni() {
    return (
        <>
            <Header />

            <main className="alumni-page">
                <AlumniHero />
                <AlumniForum />
                <AlumniVideos />
                <AlumniAccess />
                
            </main>

            <Footer />
        </>
    );
}

export default Alumni;
