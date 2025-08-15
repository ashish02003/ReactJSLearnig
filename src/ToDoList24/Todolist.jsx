import React from "react";

const TodoList = (props)=>{


    //  const deleteItem = ()=>{
    //     console.log("clicked");
    //  }
    return(<>
           <div className="Todolist"> 
           <i className="fa fa-times" aria-hidden="true" onClick={()=>{
            props.onSelect(props.id);
           }}/>
         <li>{props.data}</li>
         </div>
    </>);
}

export default TodoList;