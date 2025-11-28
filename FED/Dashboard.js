import { useTheme } from "./ThemeContext";

export default function Dashboard() {
  const { theme } = useTheme();

  return (
    <div className="dashboard">
      <h2>Dashboard - Current Theme: {theme}</h2>
    </div>
  );
}
