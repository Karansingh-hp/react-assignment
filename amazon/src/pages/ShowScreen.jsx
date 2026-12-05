import React from 'react'
import useToggle from '../hooks/useToggle'
import useFetch from '../hooks/useFetch';

const ShowScreen = () => {
   const [show,Toggle] = useToggle()

     const { data, loading, error } = useFetch(
        'https://jsonplaceholder.typicode.com/users'
    );

    if (loading) return <h3>Loading...</h3>;

    if (error) return <h3>{error}</h3>;

    
  
   
  return (
    <div style={{border:'solid 5px',padding:20}}>
      <h2>Q1. </h2>
        {show ? (
                <>
                <h1>THIS IS HIDE SIDE </h1>
                        <button onClick={Toggle} style={{height:50,width:100,backgroundColor:'pink'}}>Show</button>
                </>
        ):(
           <>
           <h1>THIS IS SHOW SIDE Hello welcome to my website</h1>
                        <button onClick={Toggle} style={{height:50,width:100,backgroundColor:'lightgreen'}}>Hide</button>
           
           </>     
        )
        }
        <hr />
<h2>Q2. Users List</h2>

            {data.map(user => (
                <h3 key={user.id}>{user.name}</h3>
            ))}

<hr />
            <h2>Q3. Posts List</h2>

            {data.slice(0, 10).map(post => (
                <div key={post.id}>
                    <h3>{post.id}. {post.title}</h3>
                </div>
            ))}
    </div>


 



    
  )
}



export default ShowScreen
