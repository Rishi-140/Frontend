import React from 'react'

const Compuses = ({name}) => {
  return (
    <>

        
       <div style={{color:'red',border:'2px solid yellow', borderRadius:'100px'}}><h1>{name.id}</h1>
       <h1>{name.name}</h1>
        <h1>{name.age}</h1></div> 
    </>
  )
}

export default Compuses