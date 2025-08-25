
import './App.css'
import Checkbox from './Checkbox';
import App11 from './component/app11';
import Props from './component/Props';
import Rishi from './component/Rishi'
import State from './component/State'
import Inputfield from './Inputfield';
import Student from './student';
import Radiobutton from './Radiobutton';
import Table1 from './Table';
import Compuses from './Compuses';
import Clock from './Clock';
import { useState } from 'react';
import Dis from './DD';
function App() {
 
  {/*let object1={

    name:"Rudra ",
    aage:"46",
    gender:"F"

  }
  let object2={

    name:"Ru ",
    aage:"45",
    gender:"m"

  }

   {/* const [student,setstudent]=useState()

  const [display,setdisplay]=useState(true);*/}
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
    const [clock,setclock]=useState(0)

 
  return (
    <>

   {/* <Rishi university='swami'/>*/} 
     {/* <Friut/> 
     {display? <State/>: <App11 user={object1} />}
      <button onClick={()=>{setdisplay(!display)}}>togle1</button>
      <Props user={object1}/>
      <Props user={object2}/>
       {student && <Student us={student}/>}
       <button onClick={()=>setstudent("rajesh")}>name</button>*/}
       
     <Student>
      <h1>Hello my name is rishikesh</h1>
     </Student>
     <Inputfield/>
     <Checkbox/>
     <Radiobutton/>
     <Table1/>
      {
        dataset.map((user)=>(

          <Compuses name={user}/>

        ))
      }
      <select onChange={(event)=>setclock(event.target.value)}>
        <option value={"Yellow"}>Yellow</option>
         <option value={"Red"}>Red</option>
      </select>
      
      <Clock user={clock}/>
     <Dis/>
    
    </>
  )
}


export default App