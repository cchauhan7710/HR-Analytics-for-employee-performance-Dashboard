import React, { useState, useEffect } from "react";
import {
  Menu,
  PlusCircle,
  LayoutDashboard,
  Users,
  UserCheck,
  FileBarChart2,
  PanelLeftClose,
  PanelLeft,
} from "lucide-react";
import Sidebar from "../Components/Sidebar";
import OverviewView from "../Views/OverviewView";
import EmployeeDirectoryView from "../Views/EmployeeDirectoryView";
import IndividualProfileView from "../Views/IndividualProfileView";
import ReportsView from "../Views/ReportsView";
import DataEntryModal from "../Components/DataEntryModal";

export default function Dashboard() {
  const [activeView, setActiveView] = useState("overview"); // "overview" | "directory" | "profile" | "reports"
  const [selectedEmployeeId, setSelectedEmployeeId] = useState("EMP001");
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState("review");
  const [modalEmpId, setModalEmpId] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [autoPrintTrigger, setAutoPrintTrigger] = useState(false);

  // Sidebar Collapsed state (stored in localStorage)
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(() => {
    return localStorage.getItem("hr_sidebar_collapsed") === "true";
  });

  const toggleSidebarCollapse = () => {
    setIsSidebarCollapsed((prev) => {
      const next = !prev;
      localStorage.setItem("hr_sidebar_collapsed", String(next));
      return next;
    });
  };

  // Premium Theme Switcher: Defaults to "dark" (Obsidian Luxe) with option to switch to "light" (Quartz)
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem("hr_theme");
    if (!savedTheme) {
      localStorage.setItem("hr_theme", "light");
      return "light";
    }
    return savedTheme;
  });

  const isDark = theme === "dark";

  useEffect(() => {
    localStorage.setItem("hr_theme", theme);
    if (isDark) {
      document.documentElement.classList.add("dark");
      document.body.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
      document.body.classList.remove("dark");
    }
  }, [theme, isDark]);

  // Global keyboard shortcut: Ctrl+K / Cmd+K switches directly to Employee Directory
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setActiveView("directory");
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const handleOpenDataEntry = (mode = "review", empId = "") => {
    setModalMode(mode);
    setModalEmpId(empId || selectedEmployeeId || "EMP001");
    setModalOpen(true);
  };

  const handleSelectEmployee = (empId) => {
    setSelectedEmployeeId(empId);
    setActiveView("profile");
  };

  const handleOpenReport = (empId, shouldPrint = false) => {
    setSelectedEmployeeId(empId);
    setAutoPrintTrigger(shouldPrint);
    setActiveView("reports");
  };

  const handleDataSaved = () => {
    setRefreshKey((prev) => prev + 1);
  };

  const viewMetadata = {
    overview: {
      title: "Overall Dashboard",
      icon: LayoutDashboard,
      description: "Track employee performance, attendance, and tasks.",
    },
    directory: {
      title: "Employee Directory",
      icon: Users,
      description: "Find employees and browse by department.",
    },
    profile: {
      title: "Individual Profile",
      icon: UserCheck,
      description: `Reviews, attendance, and tasks for ${selectedEmployeeId}`,
    },
    reports: {
      title: "Reports & Exports",
      icon: FileBarChart2,
      description: "Prepare employee reports and export records.",
    },
  };

  const currentMeta = viewMetadata[activeView] || viewMetadata.overview;
  const CurrentIcon = currentMeta.icon;

  return (
    <div
      className={`dashboard-theme min-h-screen transition-colors duration-300 antialiased selection:bg-[#e07a47] selection:text-white print:min-h-0 print:bg-white print:text-black ${
        isDark
          ? "dark bg-mesh-dark text-slate-100"
          : "bg-mesh-light text-slate-900"
      }`}
    >
      {/* ── Modern Collapsible Sidebar ── */}
      <Sidebar
        activeView={activeView}
        setActiveView={setActiveView}
        isDark={isDark}
        toggleTheme={toggleTheme}
        isCollapsed={isSidebarCollapsed}
        setIsCollapsed={toggleSidebarCollapse}
        mobileOpen={mobileSidebarOpen}
        setMobileOpen={setMobileSidebarOpen}
        onOpenDataEntry={handleOpenDataEntry}
        selectedEmployeeId={selectedEmployeeId}
      />

      {/* ── Main Layout Wrapper (Responsive to Sidebar Width) ── */}
      <div
        className={`flex flex-col min-h-screen transition-[padding-left] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] print:pl-0 ${
          isSidebarCollapsed ? "lg:pl-[68px]" : "lg:pl-[272px]"
        }`}
      >
        {/* ── Top Header Navigation Bar ── */}
        <header
          className={`dashboard-shell-glass sticky top-0 z-30 border-b backdrop-blur-2xl transition-all duration-300 print:hidden ${
            isDark
              ? "border-slate-800/80 bg-slate-950/80 shadow-lg shadow-black/40"
              : "border-slate-200/80 bg-white/85 shadow-xs shadow-slate-900/5"
          }`}
        >
          <div className="w-full px-3 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-2 sm:gap-4">
            <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
              <button
                onClick={() => setMobileSidebarOpen(true)}
                className={`lg:hidden flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-xl border transition-colors cursor-pointer ${
                  isDark
                    ? "border-slate-800 bg-slate-900 text-slate-300 hover:bg-slate-800"
                    : "border-slate-200 bg-white text-slate-600 hover:bg-slate-100"
                }`}
                aria-label="Open sidebar menu"
              >
                <Menu className="w-4 h-4" />
              </button>

              <button
                onClick={toggleSidebarCollapse}
                className={`hidden lg:flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-all cursor-pointer ${
                  isDark
                    ? "border-slate-800/80 bg-slate-900/60 text-slate-400 hover:text-white hover:bg-slate-800"
                    : "border-slate-200/80 bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200"
                }`}
                title={isSidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
                aria-label="Toggle sidebar collapse"
              >
                {isSidebarCollapsed ? (
                  <PanelLeft className="w-4 h-4" />
                ) : (
                  <PanelLeftClose className="w-4 h-4" />
                )}
              </button>

              <div className="flex min-w-0 items-center gap-3">
                <span className="dashboard-view-icon hidden sm:grid" aria-hidden="true">
                  <CurrentIcon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <h1 className="truncate text-lg font-bold tracking-tight sm:text-2xl">{currentMeta.title}</h1>
                  <p className="dashboard-view-description hidden sm:block truncate text-xs">{currentMeta.description}</p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
              <button
                onClick={() => handleOpenDataEntry("review")}
                className="flex items-center gap-1.5 rounded-[14px] dashboard-primary px-3.5 sm:px-4 py-2 text-xs font-bold text-white shadow-[0_12px_24px_rgba(13,45,95,0.22)] ring-1 ring-white/15 hover:brightness-105 active:scale-95 transition-all cursor-pointer"
                title="Add or update employee performance record"
              >
                <PlusCircle className="w-3.5 h-3.5 text-[#f2e9d8]" />
                <span>Quick Entry</span>
              </button>
            </div>
          </div>
        </header>

        {/* ── Main Application Content (min-w-0 for Responsive Charts) ── */}
        <main
          className="flex-1 min-w-0 w-full px-3 sm:px-6 lg:px-8 py-5 sm:py-7 print:p-0 print:m-0 overflow-x-hidden"
          key={refreshKey}
        >
          {activeView === "overview" && (
            <OverviewView
              isDark={isDark}
              onOpenDataEntry={handleOpenDataEntry}
              onSelectEmployee={handleSelectEmployee}
            />
          )}

          {activeView === "directory" && (
            <EmployeeDirectoryView
              isDark={isDark}
              onSelectEmployee={handleSelectEmployee}
              onOpenDataEntry={handleOpenDataEntry}
              onOpenReport={handleOpenReport}
            />
          )}

          {activeView === "profile" && (
            <IndividualProfileView
              isDark={isDark}
              selectedEmployeeId={selectedEmployeeId}
              onSelectEmployee={setSelectedEmployeeId}
              onOpenDataEntry={handleOpenDataEntry}
              onOpenReport={handleOpenReport}
            />
          )}

          {activeView === "reports" && (
            <ReportsView
              isDark={isDark}
              initialEmployeeId={selectedEmployeeId}
              autoPrint={autoPrintTrigger}
            />
          )}
        </main>
      </div>

      {/* ── Routine Data Entry Modal ── */}
      <DataEntryModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialMode={modalMode}
        prefilledEmployeeId={modalEmpId}
        onSuccess={handleDataSaved}
        isDark={isDark}
      />
    </div>
  );
}
