

// const React from "react";

import { useState } from "react";

import TodoList from "./Todolist";

const App = () => {

    const [fulname, setFulname] = useState(" ");
    const [updateData, setUpdateData] = useState([]);


    const myInput = (event) => {
        const { value } = event.target;
        setFulname(value);

    }

    const SubmitData = () => {
        setUpdateData((preValue)=>{
               

            return[...preValue,fulname];
        });
        setFulname("");
    }

    const deleteItem = (id)=>{
        console.log("delete Item")

        setUpdateData((preValue)=>{
            return preValue.filter((arrEle,index)=>{
                return (index!==id);

            });
        });
    }
    return (<>
        <div className="container">

            <div className="box">
                <h1>To do List</h1>

                <input type="text"
                    placeholder="Add Items"
                    value={fulname}
                    onChange={myInput}


                />
                <span><button onClick={SubmitData} >+</button></span>
                {/* <h1>hello {updateData}</h1> */}
                <ol>
                  
                   { updateData.map((value,index)=>{
                         {/* return <li>{value}</li>; */}
                        return <TodoList  
                          key= {index}
                          id= {index}
                        data = {value}
                        onSelect= {deleteItem} />;     
                    })
                  }
                </ol>

            </div>
        </div>
    </>);
}

export default App;