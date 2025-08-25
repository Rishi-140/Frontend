import React, { useState } from 'react'

const Rishi = ({university}) => {

    const[count,setcount]=useState(0);
    const hook=()=>{

        alert("button clicked");

    }
    function operation(a,b,op){

        if(op=="+"){
            return a+b;
        }
        else if(op=="-"){
            return a-b;
        }
        else{
            return a*b;
        }
    }
    function veg (name){
        return alert(name);
    }
  return (
    <>
    <h1>{university}</h1>
    <h1>{operation(3,4,"")}</h1>
    <div>Rishi{count}</div>
    <button onClick={()=>setcount(count+1)}>Click Here</button>
    <button onClick={()=>setcount(count*0)}>Rest</button>
    <button onClick={hook}>alert</button>
     <button onClick={()=>{veg("grapes")}}>alert</button>
    </>
    
  )
}

export default Rishi

export const abc="Rakesh";