import React from "react";
import ReactDom from "react-dom";

 const loca ="Noida!";
 const img1 = "https://picsum.photos/200/300";
 const img2 = "https://picsum.photos/190/300";
 const img3 = "https://picsum.photos/191/300";
 const link = "https://www.google.com";
ReactDom.render(<>
    <h2 contentEditable="true">My name is Ashish kumar  {loca}</h2>
    <img src={img1} alt="randomImages"/>
    <img src={img2} alt="randomImages"/>
   <a href={link} target="blank"> <img src={img3} alt ="randomImages"/></a>
</>,
document.getElementById("root"));