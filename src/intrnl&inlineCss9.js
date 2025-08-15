import React from "react";
import ReactDom from "react-dom";

const heading ={
    color:"aqua",
    backgroundColor:"red",
    textAlign:"center",
    textShadow:"4px 3px 5px black"
}


ReactDom.render(
    <>

        <h2 style={heading}>My name is Ashish kumar</h2>
        <h1 style={{color:"white",backgroundColor:"black"}}>My my branch is information technology</h1>
        
    </>,
    document.getElementById("root")
);