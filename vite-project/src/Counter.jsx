// Counter Application
import React, { useState } from "react";

const Counter = ()=>{
    const [count, setCount] = useState(0)

    function increase(){
        if(count <= 9){
            setCount (count+1);
        }
    }
    function decrease(){
        if(count > -10){
            setCount (count-1)
        }
    }
    function reset(){
        setCount(0)
    }
    
    return(
        <div>
            <h1> Count:{count}</h1>
            <button onClick={increase}> Inc </button>
            <button onClick={decrease}> Dec </button>
            <button onClick={reset}> Reset </button>
        </div>
    )
}
export default Counter





import React from "react";
const [count, setCount] = useState(0)

return(
    <div>
        <button onClick={increase}>Inc</button>
        <button onClick={decrease}>Dec</button>
        <button onClick={reset}>Reset</button>
    </div>
)
export default Counter