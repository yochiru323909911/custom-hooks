import { useEffect, useRef, useState } from "react";

function useTimeout( callback, delayMs, enabled) {

    const [isScheduled, setIsScheduled] = useState(false);
    const timerId = useRef();


    const start = () => {
        if(!enabled) return
        timerId.current = setTimeout(() => callback(), delayMs);
        setIsScheduled(true);
    }

    const cancel = () => {
        clearTimeout(timerId);
        setIsScheduled(false);
    }

    useEffect(() => {
        !enabled ? cancel() : isScheduled ? start() : null;
    }, [enabled])

    return { start, cancel, isScheduled };
}

export default useTimeout;