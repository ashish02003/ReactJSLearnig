import React, { useState } from "react";




const App =  ()=>{

   const state = useState();

   const [count,setcount] = useState(0);
const incNum =()=>{
     setcount(count+1);
};

    return (<>
        <div className="mytask">
        <h1>{count}</h1>
        <button onClick={incNum}>Click</button>
        </div>
    </>)
}

export default App;

