import React, { useState } from 'react'

const State = () => {

    const [fruit,setfruit]=useState("Apple");
    const [display,setdisplay]=useState(true);


    const change=()=>{

        return setfruit(Math.floor(Math.random()*100)+100);
    }
  return (
    <><div>State</div>
    {
        display? <h1 style={{color:'red'}}>rishikesh</h1>: <h1 style={{color:'blue'}}>rishikesh</h1>
    }
    <h1>{fruit}</h1>
    <button onClick={change}>Random number</button>
    <button onClick={()=>{setdisplay(!display)}}>togle</button>
    </>
  )
}

export default State