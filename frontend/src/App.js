import { useEffect } from "react";
import Lenis from "lenis";
import { BrowserRouter, Routes, Route, useLocation, Link } from "react-router-dom";
import "@/App.css";
import LandingPage from "@/pages/LandingPage";
import AuthCallback from "@/pages/AuthCallback";
import AdminPage from "@/pages/AdminPage";
import OwnerSetupPage from "@/pages/OwnerSetupPage";

function AppRouter() {
    const location = useLocation();
    if (location.hash?.includes("session_id=")) {
        return <AuthCallback />;
    }
    const inOwnerArea = location.pathname.startsWith("/admin");
    return (
        <>
            <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/admin" element={<AdminPage />} />
                <Route path="/admin/setup" element={<OwnerSetupPage />} />
            </Routes>
            {inOwnerArea && location.pathname !== "/admin/setup" && (
                <Link
                    to="/admin/setup"
                    data-testid="owner-setup-help-link"
                    className="fixed bottom-5 right-5 z-40 rounded-full border border-[#DEE2E8] bg-[#F7F7F5] px-5 py-3 text-sm font-semibold text-[#16233F] shadow-lg transition-transform hover:-translate-y-0.5 hover:border-[#B8912A]"
                >
                    Need setup help?
                </Link>
            )}
        </>
    );
}

function App() {
    useEffect(() => {
        const lenis = new Lenis({ lerp: 0.09, anchors: true });
        let rafId;
        const raf = (time) => {
            lenis.raf(time);
            rafId = requestAnimationFrame(raf);
        };
        rafId = requestAnimationFrame(raf);
        return () => {
            cancelAnimationFrame(rafId);
            lenis.destroy();
        };
    }, []);

    return (
        <div className="App">
            <BrowserRouter>
                <AppRouter />
            </BrowserRouter>
        </div>
    );
}

export default App;
