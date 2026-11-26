import { useState } from "react";

function userCounter(initial) {

    const [value, setValue] = useState(initial);

    const inc = () => setValue(++value);

    const dec = () => setValue(--value);

    const reset = () => setValue(initial);

    return { value, inc, dec, reset };
}

export default userCounter;