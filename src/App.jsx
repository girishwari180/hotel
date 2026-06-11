import { Route, Routes } from "react-router-dom";

import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import ErrorBoundary from "./components/ErrorBoundary.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

import Home from "./pages/Home.jsx";
import Rooms from "./pages/Rooms.jsx";
import RoomDetails from "./pages/RoomDetails.jsx";
import Dining from "./pages/Dining.jsx";
import SwimmingPool from "./pages/SwimmingPool.jsx";
import PlayArea from "./pages/PlayArea.jsx";
import Booking from "./pages/Booking.jsx";
import Contact from "./pages/Contact.jsx";
import Wishlist from "./pages/Wishlist.jsx";

export default function App() {
  return (
    <ErrorBoundary>
      <div className="hotel-shell min-h-screen text-slate-900 dark:text-slate-100">
        <Header />

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/rooms" element={<Rooms />} />
            <Route path="/rooms/:id" element={<RoomDetails />} />
            <Route path="/dining" element={<Dining />} />
            <Route path="/pool" element={<SwimmingPool />} />
            <Route path="/play-area" element={<PlayArea />} />
            <Route path="/booking" element={<Booking />} />
            <Route path="/contact" element={<Contact />} />

            <Route
              path="/wishlist"
              element={
                <ProtectedRoute>
                  <Wishlist />
                </ProtectedRoute>
              }
            />
          </Routes>
        </main>

        <Footer />
      </div>
    </ErrorBoundary>
  );
}