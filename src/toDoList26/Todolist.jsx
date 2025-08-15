import React, { useState } from "react";
import DeleteIcon from '@material-ui/icons/Delete';

const TodoList = (props)=>{


     const [line,setLine] = useState(false);

   const cutIcon = ()=>{
setLine(true);
   }

   const saveIcon = ()=>{
    setLine(false);
   }
    return(<>
           <div className="Todolist">
         <span onClick={cutIcon} onDoubleClick={saveIcon}> <DeleteIcon className="deleteIcon" /> </span>
         <li style={{textDecoration:line?"line-through":"none"}}>{props.data}</li>
         </div>
    </>);
}

export default TodoList;