import { useState } from "react";

function useCounterWithStep(initial, step) {

    const [value, setValue] = useState(initial);

    const inc = () => setValue(value + step);

    const dec = () => setValue(value - step);

    const reset = () => setValue(initial);

    return { value, inc, dec, reset };
}

export default useCounterWithStep;