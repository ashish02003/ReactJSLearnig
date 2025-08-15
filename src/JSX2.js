import React from "react";

import  ReactDOM  from "react-dom";



//1st method

//JSX-javaScript extention

// ReactDOM.render(<h1>welcome to rec banda</h1>,document.getElementById("root"));



//2nd method
// ReactDOM.render(
//     React.createElement("h5",null,"hello and welcome to rec bijnor"),
//     document.getElementById("root")
// );


//3rd method using JS

var h1 = document.createElement("h1");
h1.innerHTML="welcome";
document.getElementById("root").appendChild(h1);



