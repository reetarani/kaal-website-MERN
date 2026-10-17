import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import StudentHero from "../../components/Student/StudentHero";
import StudentDirectory from "../../components/Student/StudentDirectory";
import NextChapter from "../../components/NextChapter/NextChapter";

function Student() {
    return (
        <>
            <Header />

            <main>
                <StudentHero />
                <StudentDirectory />
                <NextChapter />
            </main>

            <Footer />
        </>
    );
}

export default Student;