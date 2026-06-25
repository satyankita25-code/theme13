import { useContext } from "react";
import { ThemeContext } from "./context/ThemeContext";
import ThemeSwitcher from "./components/ThemeSwitcher";
import "./App.css";

function App() {
  const { theme } = useContext(ThemeContext);

  return (
    <div className={`container ${theme}`}>
      <h1>Theme Switcher Using Context API</h1>

      <p>
        Current Theme:
        <strong> {theme.toUpperCase()}</strong>
      </p>

      <ThemeSwitcher />
    </div>
  );
}

export default App;