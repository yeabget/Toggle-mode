import { useState } from 'react'
export default function Toggle() {
const [bgcolors,setBgColor]=useState("white")
const [colors,setColors]=useState("black")
const changer=()=>{
    if(bgcolors==="white"){
        setBgColor("black")
        setColors("white")
    }
    else{
         setBgColor("white")
         setColors("black")
    }
}

  return (
    <div className='box' style={{backgroundColor:bgcolors,
    color:colors}
    }>
      <h1>Toggle App</h1>
      <button onClick={changer}>Light Mode</button>
    </div>
  )
}
