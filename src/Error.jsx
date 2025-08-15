import React from "react";
import { NavLink } from "react-router-dom/cjs/react-router-dom.min";

const Error = () => {
  return (
    <>
      <div>
        <h1>OOps this page could not found</h1>
        <NavLink to="/">Go Back</NavLink>
      </div>
    </>
  );
};

export default Error;
