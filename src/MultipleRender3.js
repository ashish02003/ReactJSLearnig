
import React from "react";

import  ReactDOM  from "react-dom";


//rendering multiple data 

//1st method

// ReactDOM.render(
//     <div>
// <h1>welcome to rec banda</h1>
// <p>welcome to rec banda</p>
// </div>,
// document.getElementById("root"));

//2nd method
ReactDOM.render(
    [
<h1>welcome to rec banda</h1>,
<p>welcome to rec banda!!!</p>,
    ],
document.getElementById("root"));






