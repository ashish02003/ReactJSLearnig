import React, { useState } from "react";
import todo from "../images/todo.png";

const Todo = () => {
  const [inputData, setInputData] = useState("");
  const [items, setItems] = useState([]);

  const [toggleItem, setToggleItem] = useState(true);
  const [editSubmit, setEditSubmit]= useState(null);

  const addItems = () => {
    if (!inputData) {
      alert("please fill the detail")
    } else if ((inputData && !toggleItem)) {
      setItems(
        items.map((elem) => {
          if (elem.id === setEditSubmit) {
            return({ ...elem, name: inputData });
          }

      return elem;

        })

      );
      setToggleItem(false);
      setInputData('');
      setEditSubmit(null);
   
    } else {
      const allInputData = {
        id: new Date().getTime().toString(),
        name: inputData,
      };

      setItems([...items, allInputData]);
      setInputData("");
    }
  };


  const deleteIcon = (index) => {
    const updateItems = items.filter((elem) => {
      return index !== elem.id;
    });

    setItems(updateItems);
  };



  const removeAll = () => {
    setItems([]);
  };



  const editItem = (id) => {
    const newUpdateData = items.find((elem) => {
      return elem.id === id;
    });

    // console.log(newUpdateData);

    setInputData(newUpdateData.name);
    setToggleItem(false);
    setEditSubmit(id);
  };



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
            {toggleItem ? (
            
              <i
                className="fa fa-plus add-btn"
                title="Add Item"
                onClick={addItems}
              ></i>
            ) : (
              <i
                className="fa fa-edit add-btn"
                title="Add Item"
                onClick={addItems}
              ></i>
            )}
          </div>

          {items.map((elem) => {
            return (
              <div className="showItems" key={elem.id}>
                <div className="eachItem">
                  <h3>{elem.name}</h3>
                  <div className="myIcons">
                    <i
                      className="far fa-edit add-btn"
                      title="edit  Item"
                      onClick={() => editItem(elem.id)}
                    ></i>
                    <i
                      className="far fa-trash-alt add-btn"
                      title="Delete  Item"
                      onClick={() => deleteIcon(elem.id)}
                    ></i>
                  </div>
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
