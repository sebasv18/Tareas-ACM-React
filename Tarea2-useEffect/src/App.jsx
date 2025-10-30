import { useState } from "react";
import { Start } from "./components/start";
import { Btn } from "./components/btn";
import { Counter } from "./components/counter";

function App() {
  const [page, setPage] = useState("Start");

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
  </>)
}

export default App