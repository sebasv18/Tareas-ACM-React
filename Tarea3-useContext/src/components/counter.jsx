import { useEffect, useState } from "react"
import { Btn } from "./btn";

export function Counter() {
    const [count, setCount] = useState(0);
    const [running , setRunning] = useState(true);

    useEffect(() => {
        let interval;

        if(running) {
            interval = setInterval(() => {
                setCount(prevCount => prevCount + 1);
        } , 1000);
        }

        return () => {
            clearInterval(interval);
        };
    }, [running]);

    return (<>
        <h2>Counter: {count}</h2>
        <Btn onClick={() => setRunning(running ? false : true)}>
            <p>{running ? "Pause" : "Start"}</p>
        </Btn>
        <Btn onClick = {() => setCount(0)}>
            <p>Reset</p>
        </Btn>
    </>);
}