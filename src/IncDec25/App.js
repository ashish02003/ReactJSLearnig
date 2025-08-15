import React, { useState } from "react";

import AddIcon from '@material-ui/icons/Add';
import DeleteIcon from '@material-ui/icons/Delete';
import Button from '@material-ui/core/Button';






const App = () => {



    const [count, setcount] = useState(0);


    const incNum = () => {
        setcount(count + 1);
    };

    const decNum = () => {
        if (count > 0) {
            setcount(count - 1);
        }

        else {
            alert("zero limts");
            setcount(0);
        }
    }

    return (<>

        <div className="container">


            <div className="box">

                <h1>{count}</h1>
                <div className="btns">
                <Button onClick={incNum} className="btnGreen"><AddIcon /></Button>

                 <Button onClick={decNum} className="btnRed"><DeleteIcon /></Button>
                </div>
            </div>

        </div>
    </>)
}

export default App;

