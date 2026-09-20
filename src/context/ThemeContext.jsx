import { createContext,  useEffect, useState } from "react";

const ThemeContext = createContext(null);

const SETTINGS_KEY = "resumeai_settings";

const DEFAULT_SETTINGS = {
  theme: "light",
  emailNotifications: true,
  resumeUpdates: true,
};

function getSavedTheme() {
  try {
    const savedSettings = localStorage.getItem(SETTINGS_KEY);

    if (!savedSettings) {
      return DEFAULT_SETTINGS.theme;
    }

    const parsedSettings = JSON.parse(savedSettings);

    return parsedSettings.theme || DEFAULT_SETTINGS.theme;
  } catch {
    return DEFAULT_SETTINGS.theme;
  }
}

 export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(getSavedTheme);

  useEffect(() => {
    document.documentElement.classList.toggle(
      "dark-mode",
      theme === "dark"
    );

    try {
      const savedSettings = localStorage.getItem(SETTINGS_KEY);

      const currentSettings = savedSettings
        ? JSON.parse(savedSettings)
        : DEFAULT_SETTINGS;

      localStorage.setItem(
        SETTINGS_KEY,
        JSON.stringify({
          ...DEFAULT_SETTINGS,
          ...currentSettings,
          theme,
        })
      );
    } catch {
      localStorage.setItem(
        SETTINGS_KEY,
        JSON.stringify({
          ...DEFAULT_SETTINGS,
          theme,
        })
      );
    }
  }, [theme]);

  function changeTheme(selectedTheme) {
    setTheme(selectedTheme);
  }

  function toggleTheme() {
    setTheme((currentTheme) =>
      currentTheme === "dark" ? "light" : "dark"
    );
  }

  const value = {
    theme,
    isDarkMode: theme === "dark",
    changeTheme,
    toggleTheme,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}


export default ThemeContext;