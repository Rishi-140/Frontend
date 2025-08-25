import React, { useEffect, useState } from 'react'

const Clock = ({user}) => {
    const[time,settime]=useState()
    useEffect(()=>{
        setInterval(()=>{
            settime(new Date().toLocaleTimeString())

        },1000);

    },[])

  return (

    <div><h1 style={{color:user}}>{time}</h1></div>
  )
}

export default Clock