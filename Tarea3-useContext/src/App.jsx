import { useState, useEffect } from "react";
import { Start } from "./components/start";
import { Btn } from "./components/btn";
import { Counter } from "./components/counter";
import { useTheme } from "./components/ThemeContext";
import { ThemeProvider } from "./components/ThemeProvider.jsx";
import ThemeToggle from "./components/ThemeToggle";

function App() {
  const [page, setPage] = useState("Start");

  const { dark } = useTheme();

  useEffect(() => {
    document.body.className = dark ? "dark" : "light";
  }, [dark]);

  const differentStart = page === "Start" ? "bright" : "dark";
  const differentCounter = page === "Counter" ? "bright" : "dark";

  return(<>
      <Btn
        difference = {differentStart}
        onClick={() => setPage("Start")}
      >
        Home
      </Btn>
      <Btn
        difference = {differentCounter}
        onClick={() => setPage("Counter")}
      >
        <p>Counter</p>
      </Btn>

      {page === "Start" && <Start />}
      {page === "Counter" && <Counter />}

      <ThemeToggle />
  </>)
}

export default App