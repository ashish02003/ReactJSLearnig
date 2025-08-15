import React, { useContext } from "react";

import { FirstName, LastName } from "./App";

const ComC = () => {

    const fname = useContext(FirstName);
    const lname = useContext(LastName);
    return (<>
       <h1>Hello and welcome to rec banda!! {fname} {lname}</h1>
    </>);
}


export default ComC;

