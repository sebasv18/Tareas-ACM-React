import { useEffect } from 'react'
import { Form } from './components/Form.jsx'
import { useTheme } from "./components/ThemeContext";
import ThemeToggle from "./components/ThemeToggle";
import './App.css'

function App() {

  const { dark } = useTheme();

  useEffect(() => {
    document.body.className = dark ? "dark" : "light";
  }, [dark]);

  return (
    <>
      <ThemeToggle />
      <Form />      
    </>
  )
}

export default App
