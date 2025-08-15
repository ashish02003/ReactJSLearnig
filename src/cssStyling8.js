import React from "react";
import ReactDom from "react-dom";
import "./index.css";

const loca = "Noida!";
const img1 = "https://picsum.photos/200/300";
const img2 = "https://picsum.photos/190/300";
const img3 = "https://picsum.photos/191/300";
const link = "https://www.google.com";

ReactDom.render(
    <>
        <h2 className="heading">My name is Ashish kumar  {loca}</h2>
        <div className="images">
            <img src={img1} alt="randomImages" />
            <img src={img2} alt="randomImages" />
            <a href={link} target="blank"> <img src={img3} alt="randomImages" /></a>
        </div>
    </>,
    document.getElementById("root")
);