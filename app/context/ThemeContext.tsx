// context/ThemeContext.tsx
"use client";
import {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
} from "react";

type Theme = "light" | "dark";

const ThemeContext = createContext<{
  theme: Theme;
  toggleTheme: () => void;
}>({
  theme: "light",
  toggleTheme: () => {},
});

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    // ✅ Detect system preference
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)");

    // Set initial theme
    setTheme(prefersDark.matches ? "dark" : "light");

    // Listen for changes (if user switches system theme)
    const handleChange = (e: MediaQueryListEvent) => {
      setTheme(e.matches ? "dark" : "light");
    };

    prefersDark.addEventListener("change", handleChange);

    return () => {
      prefersDark.removeEventListener("change", handleChange);
    };
  }, []);

  useEffect(() => {
    // ✅ Apply theme globally to <body>
    document.body.className = theme;
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
