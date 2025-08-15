import React from "react";
import { useParams } from "react-router-dom/cjs/react-router-dom.min";
const User = ()=>{

    const {fname,lname} = useParams();
    return (<>
        <h1>Welcome to user {fname} {lname} us page!!</h1>
    </>);
};

export default  User;