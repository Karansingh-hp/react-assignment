// import React , {useEffect, useState} from 'react'

// const HomePage = () => {
// const [recipes,setRecipes]= useState([])
    
   
//      useEffect(()=>{
//           setTimeout(()=>{
   
//             fetch ("https://dummyjson.com/recipes")
            
            
//             .then (res => res.json())
//             .then (data => setRecipes(data.recipes))
//             .catch (err => console.log (err))
//      },5000)
//         },[])

   
//         console.log(recipes)
//   return (
//     <div>
//        {recipes.map((r)=>(  
//         <div key = {r.id}>
//             <h1>{r.name}</h1>
//             <h2>{r.rating}</h2>
           
//             </div>

//     ))
//         }
//     </div>
//   )
// }

// export default HomePage




















import React from 'react'
import { useNavigate } from 'react-router-dom'

const HomePage = () => {

  const navigate = useNavigate()
  return (
    <div>
      
<h1>this this home pAGE </h1>
<button onClick={()=>navigate ('/Applicationfilter')}>go to Applicationfilter</button>

    </div>
  )
}

export default HomePage

