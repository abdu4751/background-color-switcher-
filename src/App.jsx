
import { useState } from 'react'
import './App.css'

function App() {
  let colorsName=["Red","Green","Blue","Chocolate","Purple",'Orange', "Pink"]
  let [bodyColor, setBodyColor]=useState("")

  let OnColorChange=(colorValue)=>{
    
    setBodyColor(colorValue)
  }

  return (
    <>
    <div className='main-container' style={{width:'100%',backgroundColor:bodyColor,height:'100vh'}} >
   <div className='button-container'>
    <div className="map-button-container">
      {
        colorsName.map((buttonColor)=>{
          return(
            <button className='color-btn' style={{backgroundColor:buttonColor , border:'none', borderRadius:'20px', color:'whitesmoke'}} onClick={()=>OnColorChange(buttonColor)}>{buttonColor}</button>
          
          )
        
        })
        
      } 
      <p className='color-change-line'>Current background color:{bodyColor}</p>
    </div>
   </div>
    </div>
    </>
  )
}

export default App
