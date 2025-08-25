import React from 'react'

const Table1 = () => {

    const dataset=[{
        id:1,
        name:'rishi',
        age:46
   

    },
    {
        id:2,
        name:'rish',
        age:47
      

    },
    {
        id:3,
        name:'ris',
        age:48
    },
    {
        id:4,
        name:'ri',
        age:49
        

    }

    ]

  return (
    <>
        <table border="3">
            <thead>
                <tr>
                    <td>id</td>
                    <td>Name</td>
                    <td>roll</td>
                </tr>
            </thead>
            <tbody>
               {
                dataset.map((user)=>(
                        <tr key={user.id}>
                        <td>{user.id}</td>
                        <td>{user.name}</td>
                        <td>{user.age}</td>
                       
                        </tr>
                ))
               }
            </tbody>
        </table>
        
               
    </>
  )
}

export default Table1