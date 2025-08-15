import React, { useState } from "react";

const App = () => {
    let mytime = new Date().toLocaleTimeString();

    const [ctime,setCtime] = useState(mytime);

    const updateTime = ()=>{

    
        mytime = new Date().toLocaleTimeString();
         setCtime(mytime);
    }

    setInterval(updateTime,1000);  //ye function bar bar call hota rhega aur 1000 ms ke badd time change hota  rhega

    return (
        <>
            <div className="mytask">
                <h1>{ctime}</h1>
                <button onClick={updateTime}>Click</button>
            </div>
        </>)
}

export default App;