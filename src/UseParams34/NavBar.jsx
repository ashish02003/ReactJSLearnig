import React from "react";
import { NavLink } from "react-router-dom";
// import { NavLink } from "react-router-dom/cjs/react-router-dom";

const NavBar = () => {
  return (
    <>
      <header className="Nav_bar">
        <NavLink exact activeClassName="active_class" to="/">
          About us
        </NavLink>
        <NavLink exact activeClassName="active_class" to="/services">
          services
        </NavLink>
        {/* to="/user/ashish/kumar" ye bydefault yhi show krega */}
        <NavLink exact activeClassName="active_class" to="/user/ashish/kumar">
          user
        </NavLink>
        <NavLink exact activeClassName="active_class" to="/contact">
          Contact us
        </NavLink>
      </header>
    </>
  );
};

export default NavBar;
