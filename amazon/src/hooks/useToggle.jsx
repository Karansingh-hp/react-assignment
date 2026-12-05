import React, { useState } from 'react'




const useToggle = () => {

    const [show,setShow]= useState (true)
   

    const Toggle =()=>{
     
      
      setShow(!show)  
    }
    
  return [
    show,
    Toggle
    
  ]
}

export default useToggle
