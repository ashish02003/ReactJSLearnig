
import React from "react";

import  ReactDOM  from "react-dom";

const fname= "ashish";
const lname = "kumar";

// in curley braces we can use only expressions not statement like {if,else,else if}
ReactDOM.render(<>
<h2>my name is  {fname+""+lname} </h2>
<h4>my facv number is {7+8}</h4>
<h1>welcome to new delhi!! </h1>
<h1>welcome to new delhi!! and mumbai</h1>
</>,document.getElementById("root"));




