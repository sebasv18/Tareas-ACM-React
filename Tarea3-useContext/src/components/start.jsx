import { useEffect } from "react";

export function Start() {
    useEffect(() => {
        document.title = "Home - Counter App";
    }, []);

    return (
        <div>
            <h1>Welcome to the Counter App</h1>
            <p>This is the home page. Use the buttons above to navigate to the counter.</p>
        </div>
    );
}
