import React, { useContext } from 'react'
import UserContext from '../context/UserContext'

const UserPage = () => {
    const {lightMode,toggelMode,User}=useContext(UserContext)
  return (
    
    <div style={{color:lightMode?"white":"black"
    ,backgroundColor:lightMode?"black":"white",
    height:500,width:'2000',}}>


      <div style={{height:90,width:'100%',backgroundColor:'yellow'}}>
        <h2 style={{color:lightMode?"blue":"black", }}>{userName}</h2>
        <ul style={{display:'flex',listStyle:'none',justifyContent:'space-evenly',color:lightMode?"blue":"black",paddingLeft:900}}>
          <li>HOME</li>
          <li>ABOUT</li>
          <li>SERVICE</li>
          <li>CONTACT</li>
        </ul>
      </div>

      
      <h1> Lightmode or Darkmode </h1>

      <h1 >HELLO BUDDY</h1>
    
      <h1>QUESTION NO:1</h1>

<button onClick={toggelMode}style={{height:100,width:100,borderRadius:20,backgroundColor:'lightgreen'}}>click</button>


    </div>
  )
}



export default UserPage

