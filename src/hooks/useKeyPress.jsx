import { useEffect, useState } from "react";

function useKeyPress(key) {

    const [isPressed, setIsPressed] = useState();

    const handleKeyDown = (event) => {
        if (key === event.key)
            setIsPressed(true);
    }

    const handleKeyUp = (event) => {
        if (event.key === key)
            setIsPressed(false);
    }

    useEffect(() => {

        window.addEventListener("keydown", handleKeyDown);
        window.addEventListener("keyup", handleKeyUp);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
            window.removeEventListener("keyup", handleKeyUp);
        }
    }, [])

    return isPressed;
}

export default useKeyPress;