import React, { useEffect, useState } from "react";

const App = ()=>{
        
         
    const [num,setNum] = useState(0);

    const [nums,setNums] =useState(0);

// useEffect(()=>{

//     alert("Hey!! I am Clicked");
// },[]);   //jb page refresh hoga keval tv ye chalega BCZ esme Empty Array pass hai
      


// useEffect(()=>{

//     alert("Hey!! I am Clicked");
// },[num]); // only num wala chalega


//for showing the result in title bar

useEffect(()=>{

    document.title= `alert you have click ${num} times`;
})


    return(<>
        <button onClick={()=>{setNum(num+1)}}>Click me {num}</button>
        <button onClick={()=>{setNums(nums+1)}}>Click me {nums}</button>
    </>);
}

export default App;