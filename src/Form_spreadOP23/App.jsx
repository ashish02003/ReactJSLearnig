import React, { useState } from "react";

const App = () => {

    const [myname, setMyname] = useState({
        fName: "",
        lName: "",
        Email:"",
        Number:"",



    });

    const inputEvent = (event) => {
       

        const{name,value} = event.target;



        setMyname((preValue) => {
            //   console.log(preValue);
              return{
                ...preValue,
                [name]:value,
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