import React from 'react'
import { useState ,useEffect} from 'react'

const Dis = () => {
  
        const[counter,setcounter]=useState(0)
       useEffect(()=>{

            console.log(counter+1);
      
           
       },[counter]) 

     return (
       <>     
           
           <button onClick={()=>setcounter(counter+1)}>button</button>
        </>
     )
}

export default Dis