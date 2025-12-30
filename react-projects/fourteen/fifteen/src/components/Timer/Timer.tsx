import { useEffect, useRef, useState } from "react"


const Timer = () => {

    const [seconds, setSeconds] = useState(0);
    const intervalId = useRef(0);

    const startTimer = () => {
        intervalId.current = setInterval(() => {
            setSeconds(second => second + 1)
            console.log(seconds);
        }, 1000);
    }

    useEffect(() => {
        startTimer();
        return () => clearInterval(intervalId.current);
    }, []);

    console.log(intervalId.current);

    return <span>{seconds}</span>
}

export default Timer;