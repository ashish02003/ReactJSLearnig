import React from "react";
import { useHistory, useLocation, useParams } from "react-router-dom/cjs/react-router-dom.min";
const User = ()=>{

    const {fname,lname} = useParams();
    const location = useLocation(); //to find the current URL path
    const history = useHistory();
    console.log(history);

    console.log(location);
    return (<>
        <h1>Welcome to user {fname} {lname} us page!!</h1>
        <h1>My current Location is :{location.pathname}</h1> 
        {location.pathname ==='/user/ashish/kumar'?
        <button onClick={()=>history.goBack()}>Click me</button>:null} 
        {/* <button onClick={()=>history.push("/")}>Home page</button>:null}  */}
    </>);
};
 
export default  User;