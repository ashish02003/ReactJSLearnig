import React, { useState } from "react";

const App = () => {

    const [myname, setMyname] = useState({
        fname: "",
        lname: "",
        email: "",
        number: "",
    });

    const inputEvent = (event) => {
        // console.log(event.target.value)
        // console.log(event.target.name)

        // const value = event.target.value;
        // const name = event.target.name; // jis input field me user likh rha h us input field ka name

        const { value, name } = event.target;



        setMyname((preValue) => {
            console.log(preValue);
            if (name === "fName") {
                return {

                    fname: value,
                    lname: preValue.lname, //lname ki previous value
                    email:preValue.email,
                    number:preValue.number, 
                };
            } else if (name === "lName") {
                return {
                    fname: preValue.fname,
                    lname: value,
                    email:preValue.email,
                    number:preValue.number,
                };
            }
            else if (name === "Email") {
                return {
                    fname: preValue.fname,
                    lname: preValue.lname,
                    email:value,
                    number:preValue.number,
                };
            }
            else if (name === "Number") {
                return {
                    fname: preValue.fname,
                    lname: preValue.lname,
                    email:preValue.email,
                    number:value,
                };
            }


        });

    };

    return (<>
        <div>
            <h1>Welcome {myname.fname} {myname.lname}</h1>
            <h2>wow!! {myname.email} {myname.number}</h2>
            <input
                type="text"
                name="fName"
                onChange={inputEvent}
                value={myname.fname}
            />

            <input
                type="text"
                name="lName"
                onChange={inputEvent}
                value={myname.lname}

            />

            <input
                type="email"
                name="Email"
                onChange={inputEvent}
                value={myname.email}

            />

            <input
                type="number"
                name="Number"
                onChange={inputEvent}
                value={myname.number}

            />
            <button>submit 👌 </button>

        </div>
    </>);
}

export default App;