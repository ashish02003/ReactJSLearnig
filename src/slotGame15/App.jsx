import React from "react";

const Slotm = (props)=>{
    //  let x = "😄";
    //  let y = "😄";
    //  let z = "😲";

    //   let x = props.x;
    //  let y = props.y;
    //  let z = props.z;

     let {x,y,z} = props;  // used array destructring


     if(x===y && (y===z)){
        return (<>
            <h1>{x}{y}{z}</h1>
            <h1>This is matching</h1>
        </>)
     }

     else {
        return (<>
            <h1>{x}{y}{z}</h1>
            <h1>This is not matching</h1>
            <hr></hr>
        </>) 
     }

}

const App = ()=>(
    
<>
    <h1 className="heading"> 🎰Welcome to Slot<span>machine game</span>  🎰</h1>
<Slotm x = "😄" y = "😄" z = "😄"/>
<Slotm x = "😄" y="😎" z = "😧"/>
<Slotm  x = "😄" y="🎅" z = "😧"/>
    </>
     
    )
    

export default App;