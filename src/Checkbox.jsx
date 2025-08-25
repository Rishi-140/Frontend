import React, { useState } from 'react'

const Checkbox = () => {
    const[skills,setskills]=useState([])
    const onchange1=(event)=>{console.log(event.target.value, event.target.checked);
        if(event.target.checked){
            setskills([...skills,event.target.value])
        }
        else{
            setskills([...skills.filter((items)=>items!=event.target.value)])
        } 
    }

   
  return (
    <><div>Checkbox</div>
    <h1>{skills}</h1>
    <input type='checkbox'value='php'onChange={onchange1} id="php"/>
    <label htmlFor="php">PHP</label>
    <input type='checkbox' value='Java'onChange={onchange1} id="Java"/>
    <label htmlFor="Java">Java</label>
    <input      type='checkbox' value='Css'onChange={onchange1} id="Css"/>
    <label htmlFor="Css">Css</label>
    <input type='checkbox' value='Html'onChange={onchange1} id="Html"/>
    <label htmlFor="Html">Html</label>
    </>
  )
}

export default Checkbox