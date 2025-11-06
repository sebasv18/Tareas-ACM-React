import { useState } from "react";
import { ThemeContext } from "./ThemeContext";

export function ThemeProvider({ children }){
    const [dark , setDark] = useState(false)
    
    const alternateTheme = ()=>{
        setDark(!dark);
    }
    
    return(<>
        {/* Proveemos el estado 'dark' y la función 'alternateTheme' a los componentes hijos */}
        <ThemeContext.Provider value={{ dark , alternateTheme }}>
            {children} {/* Todos los elementos dentro de "ThemeContext.Provider" podrán acceder a "value={{ dark , alternateTheme }" sin necesidad de usar props */}
        </ThemeContext.Provider>
    </>);
}