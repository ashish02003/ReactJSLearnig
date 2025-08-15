import React, { useState } from "react";

const App = () => {

    const [myname, setMyname] = useState("");

    const [fullName, setFullName] = useState("")

    const inputEvent = (event) => {
        // console.log(event.target.value);
        setMyname(event.target.value)
    }

    const SubmitData = (event) => {
        event.preventDefault();  //page ko refresh nhi karega
        setFullName(myname);
    }

    return (<>
        <div>
            <h1>Welcome{fullName}</h1>
            <input
                type="text"
                onChange={inputEvent}
                value={myname}
            />

            <button onClick={SubmitData}>submit 👌 </button>

        </div>
    </>);
}

export default App;