import React from 'react'
import { useState } from 'react'

const Inputfield = () => {
    
        const [name,setname]=useState()
        const [age,setage]=useState()
        const [email,setemail]=useState()
  return (
    <>
        <input type='text' value={name}onChange={(event)=>setname(event.target.value)}placeholder='Enter the Name'/><br/>

        <input type='text'value={age} onChange={(event)=>setage(event.target.value)} placeholder='Enter the Age'/>
        <br/>
        <input type='text'value={email} onChange={(event)=>setemail(event.target.value)}placeholder='Enter the Email'/>
       
        <h1>{name}</h1>
        <h1>{age}</h1>
        <h1>{email}</h1>
         <button onClick={()=>{setname(""),setage(""),setemail("")}}>Delete</button>

    </>
  )
}

export default Inputfield