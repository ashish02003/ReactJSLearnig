import React from "react-dom";

import ReactDom from "react-dom";
 import Card from "./Card";
import Sdata from "./Sdata";

import "./netflix.css"


ReactDom.render( <>
 <h1 className="heading">Top 5 netflix series</h1>
       
       { Sdata.map((val)=>{
         return (
             <Card
             imgsrc={val.imgsrc}
             title={val.title}
             sname={val.sname}
             link={val.link}
         />
         );
        })}
        
    
</>,document.getElementById("root"));