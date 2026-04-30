import { createContext, useContext } from "react";
import { useColorScheme } from "react-native";

const colors = {
  light: {
    background: "#fafafa",
    title: "#1d1d1d",
    accent: "#888",
  },
  dark: {
    background: "#1a1a1a",
    title: "#ececec",
    accent: "#a0a0a0",
  },
};

const ThemeContext = createContext(colors.light);

export function ThemeProvider({ children }: React.PropsWithChildren) {
  const scheme = useColorScheme() ?? "light";
  console.log(scheme);
  const theme = colors[scheme];

  return (
    <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
