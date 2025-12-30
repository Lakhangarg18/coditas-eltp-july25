import { useState } from "react";
import Main from "./components/Main/Main"


const App = () => {
    const [showMain, setShowMain] = useState(true);

    return (
        <>
            { showMain && <Main /> }
            <button onClick={() => setShowMain(false)}>Destroy Main</button>
        </>
    )
}

export default App;