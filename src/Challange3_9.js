import React from "react";
import ReactDOM from "react-dom";

import "./index.css"

let currentDate = new Date();

currentDate = currentDate.getHours();

let greeting = "";

let mystyle = {

}

if(currentDate>=1 && currentDate<12)
{
greeting="Good Morning";
mystyle.color="green";
}

else if(currentDate<19){
    greeting="GoodAfternoon";
    mystyle.color="yellow";
}

else{
    greeting="Good night";
    mystyle.color="aqua";
}


ReactDOM.render(
<>
<h1>Hello sir,<span style={mystyle}>{greeting}</span></h1>
</>
,document.getElementById("root"))