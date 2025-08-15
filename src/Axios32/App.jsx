import React, { useEffect, useState } from "react";

import axios from "axios";

const App = ()=>{

    const [num , setNum] = useState();
    const [name , setName] = useState();
    const [moves , setMoves] = useState();

    useEffect(()=>{
        async function getData(){

            const res = await axios.get(`https://pokeapi.co/api/v2/pokemon/${num}`);
            setName(res.data.name)
            setMoves(res.data.moves.length)

        }

        getData();


    })

    return (<>
        <h1>You have choose the number<span style={{color:"green"}}> {num}</span></h1>
        <h1>The name is <span style={{color:"green"}}> {name}</span></h1>
        <h1>The moves are  <span style={{color:"green"}}>{moves}</span></h1>
        <select value={num} onChange={(event)=>{setNum(event.target.value)}}>
            <option value="1">1</option>
            <option value="25">25</option> 
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
        </select>
    </>);
}

export default App;