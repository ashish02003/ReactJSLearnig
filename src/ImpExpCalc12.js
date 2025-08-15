//index.js file

import React from "react";

import ReactDOM from "react-dom";

import add,{mul,sub,div}from "./slotGame15/App";

ReactDOM.render(<>
    <ol>
        <li>Sum of two number is :{add(4,7)}</li>
        <li>Subtraction  of two number is : {sub(10,8)}</li>
        <li>Multiplication of two number is : {mul(20,8)}</li>
        <li>Division  of two number is : {div(40,3)}</li>
    </ol>
</>,document.getElementById("root"));


//App.js File
function add(a,b){
    return a+b;
}

function sub(a,b){
    return a-b;
}

function mul(a,b){
    return a*b;
}

function div(a,b){
    let division =a/b;
    division = division.toFixed(2);
    return (division);
}

export default (add);
export {sub,mul,div}