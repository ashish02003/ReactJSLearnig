//index.js

import React from "react";
import ReactDom from "react-dom";
import myname, { from, city, college } from "./App";

ReactDom.render(<>
    <ol>
        <li>Hello</li>
        <li>Hii</li>
        <li>{myname}</li>
        <li>{from}</li>
        <li>{city()}</li>
        <li>{college()}</li>
    </ol>
</>, document.getElementById("root"));

// import * as allproperty from "./App";
/* {/* <li>{allproperty.default}</li>
    <li>{allproperty.from}</li>
    <li>{allproperty.city()}</li>
    <li>{allproperty.college} */

//App.jsx

// import React from "react";

const myname = "ashish_Kumar";
const from = "noida!!"

function city(){
    let city_name="delhi";
    return city_name;
}

function college(){
    let college_name="RECB";
    return college_name;
}

export default myname;
export {from,city,college};