import React, { useEffect, useState } from 'react'

const Useeffec = () => {

    const[counter,setcounter]=useState(0)
    useEffect(()=>{
        coun();
        
    },[counter])
    function coun(){

        console.log("count is:${d+2}");
    }
  return (
    <>    <div>Useeffect</div>

        <button onClick={()=>setcounter(counter+1)}>button</button>
    </>
  )
}

export default Useeffec