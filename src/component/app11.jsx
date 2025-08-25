import React, { useState } from 'react'

const App11 = (user) => {

    const [count,setnumber]=useState(0)
  return (
    <>

    <h1>{user.age}</h1>

    <button onClick={()=>setnumber(count+1)}>update condition </button>
    <button onClick={()=>setnumber(count*0 )}>reset  condition </button>
    {
            count==0?<h1>condition 0</h1>:
            count==1?<h1>condition 1</h1>:
            
            count==2?<h1>condition 2</h1>:
            
            count==3?<h1>condition 3</h1>:
            <h1>other condition </h1>
            


    }
    
    
    </>
  )
}

export default App11
