import React, { lazy, Suspense, useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import CustomCursor from "./components/CustomCursor";
import Preloader from "./components/Preloader";
import Home from "./components/Home";
import InquiryDrawer from "./components/InquiryDrawer";
import { useSmoothScroll } from "./hooks/useSmoothScroll";
import "./styles/index.css";

const ProjectDetail = lazy(() => import("./components/ProjectDetail"));

function AppContent() {
  const [isIntroReady, setIsIntroReady] = useState(false);
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);
  const location = useLocation();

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
      document.title = "Abubakar Zewar (Malik Abubakar) — Software Engineer";
    }
  }, [location.pathname]);

  const handleIntroComplete = React.useCallback(() => {
    setIsIntroReady(true);
  }, []);

  useSmoothScroll(isInquiryOpen);

  return (
    <div className="portfolio-app-root">
      {/* Custom Cursor System */}
      <CustomCursor />

      {/* Cinematic Session-Aware Preloader */}
      <Preloader onComplete={handleIntroComplete} />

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
        <Route
          path="/work/:slug"
          element={
            <Suspense fallback={null}>
              <ProjectDetail />
            </Suspense>
          }
        />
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
      <InquiryDrawer
        isOpen={isInquiryOpen}
        onClose={() => setIsInquiryOpen(false)}
      />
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
