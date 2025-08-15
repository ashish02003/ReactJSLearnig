import React from "react";
// import Card from "./Card";

// import Sdata from "./Sdata";

import Netflix from "./Netflix";

import Amazon from "./Amazon";

const favSeries = "netflix";

// const  Fas = ()=>{

// if(favSeries=="netflix"){
//     return(
//         <>
//          <Amazon/>  
//         </>
//     )
// }
// else {

//     return(
//         <>
//          <Netflix/>
        
//         </>
//     )
// }}


const App = ()=>(
    
<>
    <h1 className="heading">Top 5 netflix series</h1>
       {favSeries==="netflix" ? <Netflix/>:<Amazon/>}
    </> 
    )
    

export default App;