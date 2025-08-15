import  React from "react";

import ReactDom from "react-dom";

import App from "./App";

import "./time.css";

ReactDom.render(<App/>,document.getElementById("root"));

//Spread operator
//1st case
// const myname = ["ashish","amjad"];
// const biodata= [1,...myname,"male"];
// console.log(myname);
// console.log(biodata);

// from three dot ... we can accss all values of an array

// 2nd case

// const city = ["noida","delhi","gurugram","mumbai"];

// const comp = ["Google","Amazon","Flipcart","Swiggy"];

// const res = [...city,...comp];

// console.log(res);


//3rd case
// const skills = ["c","java","kotlin","c++"];

// const [first,...remaining] = skills;
// console.log(first);
// console.log(remaining);

// 4th case 

// const fulname = {
//     fname:"ashish",
//     lname:"Kumar",
// }

// const biodata={
//     id:1,
//     ...fulname,
//     age:20,
//     grnder:"male",
// };

// console.log(biodata);






