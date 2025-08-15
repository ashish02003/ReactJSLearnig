import React, { createContext } from "react";


import ComA from "./ComA";

const FirstName = createContext();
const LastName = createContext();

const App = () => {
  return (<>
    <FirstName.Provider value={"noida and delhi"}>
      <LastName.Provider value={"backend developer"}>
       
        <ComA />

      </LastName.Provider>
    </FirstName.Provider>

  </>)
}


export default App;
export { FirstName,LastName };

