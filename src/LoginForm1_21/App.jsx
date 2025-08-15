import React, { useState } from "react";

const App = () => {

    const [myname, setMyname] = useState("");
    const [curName, setCurName] = useState("");

    const [fullName, setFullName] = useState("")
    const [updateName,setUpdateName] = useState("");

    const inputEvent = (event) => {
        // console.log(event.target.value);
        setMyname(event.target.value)
    }

    const NewinputEvent = (event) => {
        setCurName(event.target.value);
    }

    const SubmitData = (event) => {
        event.preventDefault();  //page ko refresh nhi karega
        setFullName(myname);
        setUpdateName(curName);
    }

    return (<>
        <div>
            <h1>Welcome {fullName} {updateName}</h1>
            <input
                type="text"
                onChange={inputEvent}
                value={myname}
            />

            <input
                type="text"
                onChange={NewinputEvent}
                value={curName}

            />
            <button onClick={SubmitData}>submit 👌 </button>

        </div>
    </>);
}

export default App;