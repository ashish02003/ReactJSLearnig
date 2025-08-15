import React, { useState } from "react";

const App = () => {

    const mycolor = "#a52a2a";
    const [bg, setBg] = useState(mycolor);//ye initial value hai starting me mycolor show hoga
    const [name, setName] = useState("Click.");

    const updateBackground = () => {
        setBg("yellow"); //jb click krenge tb background yellow ho jayega
        setName("WoW!😎");
    }

    const bgBack = () => {
        setBg("aqua");
        setName("clicked❤️")
    }
    return (
        <>
            <div style={{ backgroundColor: bg }}>

                <button onClick={updateBackground} onDoubleClick={bgBack}>{name}</button>
            </div>
        </>)
}

export default App;