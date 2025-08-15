import React from "react";

import {Route,Switch} from "react-router-dom";

import Contact from "./Contact";
import About from "./About";
import NavBar from "./NavBar";


const App = ()=>{
    return(<>
    <NavBar/>

    {/* when user search in URL */}
    <Switch>
        <Route  exact path="/" component = {About}/>
        <Route exact path="/contact" component = {Contact}/>
    </Switch>
  
    </>);
}

export default App;