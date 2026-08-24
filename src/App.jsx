import { useState } from "react";
import "./App.css";
import BasicProps from "./components/BasicProps.jsx";
import ChildrenProps from "./components/ChildrenProps.jsx";
import ComplexProps from "./components/ComplexProps.jsx";
import RefProps from "./components/RefProps.jsx";
import ThemeToggler, {
  ThemeProvider,
  useTheme,
} from "./components/ThemeToggler.jsx";

function Navigation() {
  const isDark = false;
  const sections = [
    { id: "basic", label: "Basic Props", icon: "📦" },
    { id: "children", label: "Children Props", icon: "👶" },
    { id: "ref", label: "Ref Props", icon: "🖇️" },
    { id: "complex", label: "Complex Props", icon: "🧩" },
    { id: "theme", label: "Theme Toggler", icon: "🎨" },
  ];
  return (
    <>
      <nav
        className={`sticky top-0 z-50 bg-white/20 backdrop-blur-md border-b border-white/20 shadow-lg p-4`}
      >
        <div className="max-w-6xl mx-auto flex justify-center gap-4">
          {sections.map((section) => (
            <button
              key={section.id}
              className="flex items-center gap-2 px-4 py-2 rounded-lg border border-blue-400 hover:bg-blue-100 hover:text-blue-600 transition-colors"
            >
              <span>{section.icon}</span>
              <span>{section.label}</span>
            </button>
          ))}
        </div>
      </nav>
    </>
  );
}

function AppContent() {
  // const isDark = false;
  const { isDark } = useTheme();
  return (
    <div
      className={`min-h-screen bg-gray-800 ${
        isDark ? "bg-gray-900" : "bg-white"
      }`}
    >
      <Navigation />
      <div className="container mx-auto px-4 py-8">
        <header
          className={`text-center mb-12 transition-colors ${
            isDark ? "text-white" : "text-gray-800"
          }`}
        >
          <h1 className="text-5xl font-bold mb-4">React props explained</h1>
          <p
            className={`text-xl ${isDark ? "text-gray-300" : "text-gray-600"}`}
          >
            A comprehensive guide to understanding props in React
          </p>
          <div
            className={`mt-4 inline-block px-6 py-2 rounded-full ${
              isDark ? "bg-gray-800" : "bg-white"
            } shadow-md`}
          >
            <span className="font-semibold">
              Built with Bun + Vite + React + Tailwind CSS
            </span>
          </div>
        </header>
        <div className="space-y-8">
          <div id="basic" className="scroll-mt-200">
            <BasicProps />
          </div>
          <div id="children" className="scroll-mt-200">
            <ChildrenProps />
          </div>
          <div id="complex" className="scroll-mt-200">
            <ComplexProps />
          </div>
          <div id="ref" className="scroll-mt-200">
            <RefProps />
          </div>
          <div id="theme-toggler" className="scroll-mt-200">
            <ThemeToggler />
          </div>
        </div>
        <footer className="mt-12 border-t border-gray-300 pt-6 text-center text-sm text-gray-500 dark:border-gray-700 dark:text-gray-400">
          Made with 💕 using Bun, Vite, React and Tailwind CSS
        </footer>
      </div>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
