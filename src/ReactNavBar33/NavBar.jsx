import React from "react";
import {NavLink} from "react-router-dom";
// import { NavLink } from "react-router-dom/cjs/react-router-dom";


const NavBar = ()=>{
    return (<>
        <NavLink exact  activeClassName="active_class" to="/">About us</NavLink>
        <NavLink exact  activeClassName="active_class" to="/contact">Contact us</NavLink>
    </>);
}

export default NavBar;