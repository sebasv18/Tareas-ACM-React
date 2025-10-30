import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  }

  const decrement = () => {
    setCount(count - 1);
  }

  return(<>

    <div>
      <h1>Contador con React</h1>
      <button onClick={increment}>Incrementar contador</button>
      <button onClick={decrement}>Disminuir contador</button>
      <p>Valor contador: {count}</p>
    </div>
  </>)
}

export default App