import React from 'react'

const Props = ({user}) => {
  return (
    <><div>Props</div>
    
        <h1>{user.name}</h1>
        <h1>{user.age}</h1>
        <h1>{user.gender}</h1>
    </>
  )
}

export default Props