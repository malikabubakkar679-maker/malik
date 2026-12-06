import React, { lazy, Suspense, useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import CustomCursor from "./components/CustomCursor";
import Preloader from "./components/Preloader";
import Home from "./components/Home";
import { useSmoothScroll } from "./hooks/useSmoothScroll";

const ProjectDetail = lazy(() => import("./components/ProjectDetail"));
const InquiryDrawer = lazy(() => import("./components/InquiryDrawer"));

function AppContent() {
  const [isIntroReady, setIsIntroReady] = useState(false);
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);
  const [hasMountedInquiry, setHasMountedInquiry] = useState(false);
  const location = useLocation();

  const openInquiry = React.useCallback(() => {
    setHasMountedInquiry(true);
    setIsInquiryOpen(true);
  }, []);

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
              onOpenInquiry={openInquiry}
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
              onOpenInquiry={openInquiry}
            />
          }
        />
      </Routes>

      {/* Interactive Project Inquiry Drawer (loaded on demand) */}
      {hasMountedInquiry && (
        <Suspense fallback={null}>
          <InquiryDrawer
            isOpen={isInquiryOpen}
            onClose={() => setIsInquiryOpen(false)}
          />
        </Suspense>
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
