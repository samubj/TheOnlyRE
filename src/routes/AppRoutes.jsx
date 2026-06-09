import { Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

import Home from "../pages/Home/Home";
import Bikes from "../pages/Bikes/Bikes";
import BikeDetails from "../pages/BikeDetails/BikeDetails";
import Compare from "../pages/Compare/Compare";
import Community from "../pages/Community/Community";
import TestRide from "../pages/TestRide/TestRide";
import Dashboard from "../pages/Dashboard/Dashboard";
import About from "../pages/About/About";
import Contact from "../pages/Contact/Contact";
import NotFound from "../pages/NotFound/NotFound";
import Wishlist from "../pages/Wishlist/Wishlist";
import Profile from "../pages/Profile/Profile";
import Bookings from "../pages/Bookings/Bookings";

function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<MainLayout />}>
                <Route index element={<Home />} />

                <Route path="bikes" element={<Bikes />} />
                <Route path="bikes/:bikeId" element={<BikeDetails />} />

                <Route path="compare" element={<Compare />} />
                <Route path="community" element={<Community />} />
                <Route path="testride" element={<TestRide />} />
                <Route path="dashboard" element={<Dashboard />} />
                <Route path="about" element={<About />} />
                <Route path="contact" element={<Contact />} />
                <Route
                    path="wishlist"
                    element={<Wishlist />}
                />
                <Route
                    path="profile"
                    element={<Profile />}
                />

                <Route
                    path="bookings"
                    element={<Bookings />}
                />

                <Route
                    path="wishlist"
                    element={<Wishlist />}
                />
                <Route path="*" element={<NotFound />} />
            </Route>
        </Routes>
    );
}

export default AppRoutes;