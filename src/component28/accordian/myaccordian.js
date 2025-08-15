import React,{useState} from "react";

const Myaccordian = (props)=>{

    const[show,setShow] = useState(false);
    return(<>

    

    <div className="main_div">
       <p onClick={()=>setShow(!show)}>{show?"➖":"➕"}</p>
       <h1 >{props.question}</h1> 
    </div>
         {show && <p className="answer">{props.answer}</p>} 
    </>)
}


export default Myaccordian;
