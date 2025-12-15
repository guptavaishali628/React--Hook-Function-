import React, { useState } from 'react'

const Hook = () => {
    //write js code here:

    //hook(useState) syntax:
    // keyword [variable, function]=useState(initial value)

    let[count, setcount]=useState(0)

    // let count=0

    let Inc=()=>{
        setcount(count++)
    }
 
    return (
    <>
      <h1>Use State in Hook</h1>
      <button onClick={Inc}>Increment</button>
      count : {count}
    </>
  )
}

export default Hook
