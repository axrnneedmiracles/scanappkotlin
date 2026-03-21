import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useApp } from './context/AppContext';

import SplashScreen from './components/SplashScreen';
import Onboarding from './pages/Onboarding';
import Discover from './pages/Discover';
import VenueDetail from './pages/VenueDetail';
import Booking from './pages/Booking';
import MyActivities from './pages/MyActivities';
import Tracker from './pages/Tracker';
import Profile from './pages/Profile';
import Bookings from './pages/Bookings';
import Community from './pages/Community';
import BottomNav from './components/BottomNav';

// Animated background blobs
function AnimatedBg() {
  return (
    <div className="animated-bg">
      <div className="blob blob-1" />
      <div className="blob blob-2" />
      <div className="blob blob-3" />
    </div>
  );
}

function MainLayout() {
  const { state } = useApp();
  const { onboardingComplete } = state;
  const location = useLocation();
  const hideBottomNav = location.pathname.startsWith('/venue/') || location.pathname.startsWith('/booking/') || !onboardingComplete;

  return (
    <>
      <Routes>
        <Route path="/" element={onboardingComplete ? <Navigate to="/discover" replace /> : <Onboarding />} />
        <Route path="/discover" element={<Discover />} />
        <Route path="/venue/:id" element={<VenueDetail />} />
        <Route path="/booking/:id" element={<Booking />} />
        <Route path="/activities" element={<MyActivities />} />
        <Route path="/tracker" element={<Tracker />} />
        <Route path="/community" element={<Community />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
      {!hideBottomNav && <BottomNav />}
    </>
  );
}

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <BrowserRouter>
      {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}
      <div className="app-wrapper">
        <AnimatedBg />
        <div style={{ position: 'relative', zIndex: 1, opacity: showSplash ? 0 : 1, transition: 'opacity 0.6s ease-in' }}>
          <MainLayout />
        </div>
      </div>
    </BrowserRouter>
  );
}
