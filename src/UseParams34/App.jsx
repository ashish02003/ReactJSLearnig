import React from "react";

import { Switch, Route } from "react-router-dom";

import Contact from "./Contact";
import About from "./About";
import NavBar from "./NavBar";
import Services from "./Services";
import User from "./User";

const App = () => {
  return (
    <>
      <NavBar />
      <Switch>
        {/* Render me jo v change krenge bs modify item will be show */}
        <Route exact path="/" render={() => <About name="Ashish_kumar!!" />} />
        <Route exact path="/Services" render={() => <Services />} />
        <Route exact path="/user/:fname/:lname" component={User} />

        <Route exact path="/contact" component={Contact} />
      </Switch>
    </>
  );
};

export default App;
