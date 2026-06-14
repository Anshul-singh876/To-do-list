import React, { useState } from "react";

const Togglebutton = () => {

    const [isOn, setIsOn] = useState(false)
                                               
    function toggle(){
        if(isOn === true){
            setIsOn(false)
        }else{
            setIsOn(true)
        }
    }

    return(
        <div>
            <h1>{isOn? "ON" : "OF"}</h1>
            <button onClick={toggle}>Click</button>
        </div>
    )

}

export default Togglebutton