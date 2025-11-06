import { useTheme } from "./ThemeContext";

export default function ThemeToggle() {
  const { dark, alternateTheme } = useTheme();

  return (
    <button onClick={alternateTheme}>
      Change to {dark ? "Light Mode" : "Dark Mode"}
    </button>
  );
}
