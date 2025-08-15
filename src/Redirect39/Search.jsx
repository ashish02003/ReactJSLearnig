import React, { useState } from "react";

import Sresult from "../Sresult";


const Search = ()=>{
    const [search,setSearch] = useState("");

    return(<>
        <div className="Search_input">
            <input type="text"
            onChange={(event)=>{setSearch(event.target.value)}}
            value={search}
             placeholder="Search anything"/>
             {search===""?null:<Sresult name={search}/>} 
        </div>
       
    </>);
};

export default Search;