import { createContext, useContext, useState } from "react";

//create theme context
const ThemeContext = createContext();

//Theme Provider Component
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };
  const value = {
    theme,
    toggleTheme,
    isDark: theme === "dark",
  };

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

//custom hook to use theme
export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return context;
}

function ThemeToggleButton() {
  const { theme, toggleTheme, isDark } = useTheme();
  return (
    <button
      className={`relative w-16 h-8 rounded-full transition-colors duration-300 ${isDark ? "bg-blue-600" : "bg-gray-300"}`}
      onClick={toggleTheme}
    >
      <div
        className={`absolute top-1 left-1 w-6 h-6 rounded-full bg-white transition-transform duration-300 flex items-center justify-center ${isDark ? "transform translate-x-8" : ""}`}
      >
        {isDark ? "🌙" : "☀️"}
      </div>
    </button>
  );
}

function ThemedCard({ title, children }) {
  const { isDark } = useTheme();

  return (
    <div
      className={`${isDark ? "bg-dark-600 text-white" : "bg-white text-gray-800"}`}
    >
      <h3>{title}</h3>
      <div>{children}</div>
    </div>
  );
}

function ThemedButton({ children, variant = "primary", onClick }) {
  const { isDark } = useTheme();

  const getButtonClasses = () => {
    if (variant === "primary") {
      return isDark
        ? "bg-blue-600  hover:bg-blue-700 text-white"
        : "bg-orange-500 hover:bg-blue-600 text-white";
    }
    if (variant === "secondary") {
      return isDark
        ? "bg-gray-700 hover:bg-gray-600 text-white"
        : "bg-gray-200 hover: bg-gray-300 text-gray-800";
    }
  };
}

function ThemeToggler() {
  const { isDark } = useTheme();
  const [clickCount, setCickCount] = useState(0);
  return (
    <section
      className={`p-8 rounded-xl shadow-lg transition-colors duration-300 
        ${isDark ? "bg-gray-900 text-white" : "bg-white text-gray-800"}`}
    >
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-3xl font-bold">Theme Toggler</h2>
        <div className="flex-items-center gap-3">
          <span className="text-sm font-medium">
            {isDark ? "Dark Mode" : "Light Mode"}
          </span>
          <ThemeToggleButton />
        </div>
      </div>

      <p className={`mb-6 ${isDark ? "text-gray-300" : "text-gray-600"}`}>
        This section demonstrates the theme toggling using
      </p>
    </section>
  );
}

export default ThemeToggler;
