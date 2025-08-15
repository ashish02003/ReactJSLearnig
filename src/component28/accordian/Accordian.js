import React, { useState } from  "react";
import questions from "./api";

import Myaccordian from "./myaccordian";
import "./accordian.css";

const Accordian =  ()=>{

    const [data,setData] = useState(questions);
    return(<>

    <section  className="main_section">
    <h1>Interview questions</h1>
          {
            data.map((value)=>{
                return <Myaccordian  key={value.id}  {...value}/>
            })
          }


          </section>
    </>)
}

export default Accordian;