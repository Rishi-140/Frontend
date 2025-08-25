import React, { useState } from 'react'

const Radiobutton = () => {
    const [radioo,setradio]=useState('Female')
    const [op,setop]=useState('')
  return (
   <> <div>Radiobutton</div>
   <h1>Selected button {radioo}</h1>
   <h1>{op}</h1>

        <input type='radio' name='Male' value='Male' 
        onChange={(event)=>setradio(event.target.value)} checked={radioo=='Male'}id='B1'/>
        <label htmlFor='B1'>Male</label>

          <input type='radio' name='Male' value='Female' onChange={(event)=>setradio(event.target.value)} checked={radioo=='Female'}id='B2'/>
        <label htmlFor='B2'>Female</label>

        <select onChange={(event)=>setop(event.target.value)}>
            <option value='Delhi'>Delhi</option>
             <option value='Mumbai' >Mumbai</option>
              <option value='Noida'>Noida</option>
        </select>
   </>
  )
}

export default Radiobutton