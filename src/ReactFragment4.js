
import React from "react";

import  ReactDOM  from "react-dom";


//rendering multiple data 

//1st method

// ReactDOM.render(
//     <>
// <h1>welcome to rec banda</h1>
// <p>welcome to rec banda</p>
// </>,
// document.getElementById("root"));

//2nd method
ReactDOM.render(
<React.Fragment>
<h1>welcome to rec banda</h1>
<p>welcome to rec banda!!!</p>
<h5>welcome to rec banda!!!</h5>
</React.Fragment>,
document.getElementById("root"));






