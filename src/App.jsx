import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import CustomCursor from "./components/CustomCursor";
import Preloader from "./components/Preloader";
import Home from "./components/Home";
import ProjectDetail from "./components/ProjectDetail";
import InquiryDrawer from "./components/InquiryDrawer";
import AdminPanel from "./components/AdminPanel";
import { useSmoothScroll } from "./hooks/useSmoothScroll";
import "./styles/index.css";

function AppContent() {
  const [isIntroReady, setIsIntroReady] = useState(false);
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");

  useEffect(() => {
    const cleanUrl = `https://malikabubakkar.vercel.app${location.pathname}`;
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", cleanUrl);

    if (location.pathname === "/" || location.pathname === "") {
      document.title = "Abubakar Zewar (Malik Abubakkar) — Software Engineer, Web, App & AI Developer";
    }
  }, [location.pathname]);

  const handleIntroComplete = React.useCallback(() => {
    setIsIntroReady(true);
  }, []);

  // Initialize Lenis smooth scroll; locks when modal is open or disabled on admin
  useSmoothScroll(isInquiryOpen || isAdminRoute);

  return (
    <div className="portfolio-app-root">
      {/* Custom Cursor System */}
      <CustomCursor />

      {/* Cinematic Session-Aware Preloader (Disabled on Admin) */}
      {!isAdminRoute && <Preloader onComplete={handleIntroComplete} />}

      {/* Route Switcher */}
      <Routes>
        <Route
          path="/"
          element={
            <Home
              isIntroReady={isIntroReady}
              onOpenInquiry={() => setIsInquiryOpen(true)}
            />
          }
        />
        <Route path="/work/:slug" element={<ProjectDetail />} />
        <Route path="/admin" element={<AdminPanel />} />
        <Route
          path="*"
          element={
            <Home
              isIntroReady={isIntroReady}
              onOpenInquiry={() => setIsInquiryOpen(true)}
            />
          }
        />
      </Routes>

      {/* Interactive Project Inquiry Drawer */}
      {!isAdminRoute && (
        <InquiryDrawer
          isOpen={isInquiryOpen}
          onClose={() => setIsInquiryOpen(false)}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
