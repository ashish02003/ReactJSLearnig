import React, { useState } from "react";
import todo from "../images/todo.png";

const Todo = () => {
  const [inputData, setInputData] = useState("");
  const [items, setItems] = useState([]);

  const addItems = () => {
    if (!inputData) {
    } else {
      setItems([...items, inputData]);
      setInputData("");
    }
  };

  const deleteIcon  = (id)=>{
     
     const updateItems = items.filter((elem,ind)=>{
           return (ind!==id);
           
      })
     
      setItems(updateItems);

  }

  const removeAll = ()=>{
    setItems([]);
  }

  return (
    <>
      <div className="container">
        <div className="box">
          <figure>
            <img src={todo} alt="pngwing" />
          </figure>
          <h3>Add Your List Here 🤞</h3>

          <div className="AddItems">
            <input
              type="text"
              value={inputData}
              placeholder="✍️Add Items..."
              onChange={(event) => setInputData(event.target.value)}
            />
            <i
              className="fa fa-plus add-btn"
              title="Add Item"
              onClick={addItems}
            ></i>
          </div>

          {items.map((elem,ind) => {
            return (
              <div className="showItems" key={ind}>
                <div className="eachItem">
                  <h3>{elem}</h3>
                  <i
                    className="fa fa-trash-alt add-btn"
                    title="Delete  Item"
                    onClick={()=>deleteIcon(ind)}
                  ></i>
                </div>
              </div>
            );
          })}

          <div className="showItemss">
            <button data-sm-link-text="remove all" onClick={removeAll}>
              <span>Remove all</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Todo;
