import React, { useState } from 'react'

function Dynmic_color() {

  let [color,setColor]=useState("black")
  return (
    <div>
      <marquee><h1>😎__welcome to react in pages__😎</h1></marquee>
      <div className='container'style={{backgroundColor:color}}>
        <div className="button">
<button style={{backgroundColor:"red"}} onClick={()=>setColor("red")}>Red</button>
<button style={{backgroundColor:"green"}} onClick={()=>setColor("green")}>green</button>
<button style={{backgroundColor:"blue"}} onClick={()=>setColor("blue")}>Blue</button>
<button style={{backgroundColor:"yellow"}} onClick={()=>setColor("yellow")}>yellow</button>
<button style={{backgroundColor:"gold"}} onClick={()=>setColor("gold")}>gold</button>
<button style={{backgroundColor:"white"}} onClick={()=>setColor("white")}>white</button>
<button style={{backgroundColor:"pink"}} onClick={()=>setColor("pink")}>pink</button>
<button style={{backgroundColor:"cyan"}} onClick={()=>setColor("cyan")}>cyan</button>
<button style={{backgroundColor:"silver"}} onClick={()=>setColor("silver")}>silver</button>
<button style={{backgroundColor:"lavender"}} onClick={()=>setColor("lavender")}>lavender</button>
<button style={{backgroundColor:"purpal"}} onClick={()=>setColor("purpal")}>purpal</button>
<button style={{backgroundColor:"grey"}} onClick={()=>setColor("lightblue")}>lightblue</button>

        </div>

      </div>


    </div>
  )
}

export default Dynmic_color
