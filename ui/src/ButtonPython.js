import React,{ useState , useEffect } from 'react'

function ButtonPython() {
    const [data, setData]= useState([{}])
  
    useEffect(() => {
      fetch("/members").then(
        res => res.json()
      ).then(
        data => {
          setData(data)
        }
      )
    }, [] )
  
    console.log(data)
  
   return (
    <div>
       {(typeof data.members === 'undefined') ? (
          <p>Loading...</p>
       ):(
          <p>{data.members}</p>
       )} 
       <button onClick={()=> fetch("/members").then(
        res => res.json()
      ).then(
        data => {
          setData(data)
        }
      )
    } > Push Me
        </button>      
    </div>
        
  )
}

export default ButtonPython
