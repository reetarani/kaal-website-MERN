import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home/Home";
import CourseDetails from "../pages/CourseDetails/CourseDetails";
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

            {/* 404 */}
            <Route path="*" element={<NotFound />} />
        </Routes>
    );
}

export default AppRoutes;