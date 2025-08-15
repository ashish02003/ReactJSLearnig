//when we create components then always save the file with .jsx extension

//index.js file
import React from "react";

import ReactDom from "react-dom";

import App from "./App";


ReactDom.render(<App/>,document.getElementById("root"));

//App.jsx file
import React from "react";

import Heading from "./Heading10";
import Paragraph from "./Paragraph10";

import OrderList from "./OrderList10";

function App() {

    return (
        <>
            <Heading />
            <Paragraph/>
            <OrderList/>
        </>
    )
}

export default App;


//This Is the code of Challage3_9.js using App.jsx as a components

// import React from "react";

// function App() {

//     let currentDate = new Date();

//     currentDate = currentDate.getHours();

//     let greeting = "";

//     let mystyle = {

//     }

//     if (currentDate >= 1 && currentDate < 12) {
//         greeting = "Good Morning";
//         mystyle.color = "green";
//     }

//     else if (currentDate < 19) {
//         greeting = "GoodAfternoon";
//         mystyle.color = "yellow";
//     }

//     else {
//         greeting = "Good night";
//         mystyle.color = "aqua";
//     }

//     return (<>
//         <>
//             <h1>Hello sir,<span style={mystyle}>{greeting}</span></h1>
//         </>
//     </>);
// }

// export default App;