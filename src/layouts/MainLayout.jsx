import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ThemeCustomizer from "../components/ThemeCustomizer";
import { useEffect, useState } from "react";

const paletteMap = {
  ocean: { brand: "#1f4dff", brand2: "#0ea5e9" },
  emerald: { brand: "#059669", brand2: "#0d9488" },
  sunset: { brand: "#ea580c", brand2: "#db2777" },
};

const radiusMap = {
  cozy: "16px",
  compact: "10px",
  sharp: "6px",
};

const MainLayout = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isDesktopSidebarCollapsed, setIsDesktopSidebarCollapsed] = useState(false);
  const [isCustomizerOpen, setIsCustomizerOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") {
      return "light";
    }

    const savedTheme = localStorage.getItem("dashboard-theme");
    return savedTheme === "dark" ? "dark" : "light";
  });
  const [accent, setAccent] = useState(() => localStorage.getItem("dashboard-accent") || "ocean");
  const [radius, setRadius] = useState(() => localStorage.getItem("dashboard-radius") || "cozy");
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("dashboard-theme", theme);
  }, [theme]);

  useEffect(() => {
    const palette = paletteMap[accent] || paletteMap.ocean;
    document.documentElement.style.setProperty("--brand", palette.brand);
    document.documentElement.style.setProperty("--brand-2", palette.brand2);
    localStorage.setItem("dashboard-accent", accent);
  }, [accent]);

  useEffect(() => {
    const value = radiusMap[radius] || radiusMap.cozy;
    document.documentElement.style.setProperty("--ui-radius", value);
    localStorage.setItem("dashboard-radius", radius);
  }, [radius]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");
    const syncDesktop = () => {
      setIsDesktop(mediaQuery.matches);
      if (mediaQuery.matches) {
        setIsSidebarOpen(false);
      }
    };

    syncDesktop();
    mediaQuery.addEventListener("change", syncDesktop);

    return () => mediaQuery.removeEventListener("change", syncDesktop);
  }, []);

  const handleMenuClick = () => {
    if (isDesktop) {
      setIsDesktopSidebarCollapsed((prev) => !prev);
      return;
    }

    setIsSidebarOpen((prev) => !prev);
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <div className="min-h-screen text-slate-900 dark:text-slate-100">
      <Sidebar
        isOpen={isSidebarOpen}
        isCollapsed={isDesktopSidebarCollapsed}
        onClose={() => setIsSidebarOpen(false)}
      />

      <div className={`min-h-screen transition-all duration-300 ${isDesktopSidebarCollapsed ? "lg:pl-24" : "lg:pl-72"}`}>
        <div className="flex min-h-screen flex-col">
        <Navbar
          onMenuClick={handleMenuClick}
          onThemeToggle={toggleTheme}
          onCustomizerOpen={() => setIsCustomizerOpen(true)}
          theme={theme}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto fade-up">{children}</div>
        </main>

        <Footer />
        </div>
      </div>

      <ThemeCustomizer
        isOpen={isCustomizerOpen}
        onClose={() => setIsCustomizerOpen(false)}
        theme={theme}
        accent={accent}
        radius={radius}
        onThemeChange={setTheme}
        onAccentChange={setAccent}
        onRadiusChange={setRadius}
      />
    </div>
  );
};

export default MainLayout;