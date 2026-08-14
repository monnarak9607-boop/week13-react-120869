import { useEffect, useState } from "react";

function DigitalClock() {
    const [time,setTime] = useState(new Date().toLocaleTimeString());

    useEffect(() => {
        const TimerID = setInterval(() => {
            setTime(new Date().toLocaleTimeSteing());
        }, 1000);
        return () => clearInterval(TimerID);
    },[]);

    return<h2>เวลาปัจจุบัน: {time}</h2>
        }
export default DigitalClock;