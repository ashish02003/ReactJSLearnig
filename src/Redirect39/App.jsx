import React from "react";

import { Switch, Route,Redirect } from "react-router-dom";

import Contact from "./Contact";
import About from "./About";
import NavBar from "./NavBar";
import Services from "./Services";
import User from "./User";
import Search from "./Search";
// import Error from "./Error";



const App = () => {
  return (
    <>
      <NavBar />
      <Switch>
        {/* Render me jo v change krenge bs modify
        (changes) item will be show */}
        <Route exact path="/" render={() => <About name="Ashish_kumar!!" />} />
        <Route exact path="/Services" render={() => <Services />} />
        <Route exact path="/search" render={() => <Search />} />
      
        <Route exact path="/user/:fname/:lname" component={User} />

        <Route exact path="/contact" component={Contact} />
        {/* <Route component={Error}/> */}
        <Redirect to="/"/> 
        {/* agar user koi v aisa path select kiya ho jo ki exist hi nhi krta ho to use redirect kr dega home page */}
      </Switch>
    </>
  );
};

export default App;
