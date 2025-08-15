
import React from "react";

import ReactDOM from "react-dom";

const fname = "ashish";

const curDate = new Date().toLocaleDateString();
const curTime = new Date().toLocaleTimeString();

ReactDOM.render(
    <>
        <h1>{`my name is ${fname} and curdate is = ${curDate}`}
        </h1>
        <h1>Current time is = {curTime}</h1>
    </>,
    document.getElementById("root"));