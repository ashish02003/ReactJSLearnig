import React from "react";
import { useState } from "react";




const App = () => {


  const newTime = new Date().toLocaleTimeString();

  const [ctime, setCtime] = useState(newTime);
  const incTime = () => {
    let updateTime = new Date().toLocaleTimeString();
    setCtime(updateTime);
  }

  return (<>
    <div className="mytask">
      <h1>{ctime}</h1>
      <button onClick={incTime}>Click</button>
    </div>
  </>)
}

export default App;

