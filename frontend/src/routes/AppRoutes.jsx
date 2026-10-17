import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home/Home";
import CourseDetails from "../pages/CourseDetails/CourseDetails";
import Placements from "../pages/Placements/Placements";
import Faculty from "../pages/Faculty/Faculty";
import CampusExperience from "../pages/CampusExperience/CampusExperience";
import Student from "../pages/Student/Student";
import InternationalCourse from "../pages/InternationalCourse/InternationalCourse";
import Contact from "../pages/Contact/Contact";
import NotFound from "../pages/NotFound";

function AppRoutes() {
    return (
        <Routes>
            {/* Home */}
            <Route path="/" element={<Home />} />

            {/* Course Details */}
            <Route
                path="/courses/:slug"
                element={<CourseDetails />}
            />
            <Route
                path="/placements"
                element={<Placements />}
            />
            <Route
                path="/faculty"
                element={<Faculty />}
            />
            <Route
                path="/campus-experience"
                element={<CampusExperience />}
            />
            <Route
                path="/student"
                element={<Student />}
            />
            <Route
                path="/international-course"
                element={<InternationalCourse />}
            />
            <Route
                path="/contact"
                element={<Contact />}
            />

            {/* 404 */}
            <Route path="*" element={<NotFound />} />
        </Routes>
    );
}

export default AppRoutes;