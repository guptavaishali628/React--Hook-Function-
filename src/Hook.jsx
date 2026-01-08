import React, { useState } from 'react'

const Hook = () => {
    //write js code here:

    //hook(useState) syntax:
    // keyword [variable, function]=useState(initial value)

    let[count, setcount]=useState(0)

    // let count=0
    let Inc=()=>{
      setcount(count+1)
    }
     
     let Dec=()=>{
      if(count<=0){
      alert("cant decreamnet less than zero")
      return
      }
      setcount(count-1)
    }

    let reset=()=>{
      setcount(0)
    }
    return (
    <>
      <h1>Use State in Hook</h1>
      <button onClick={Inc}>Increment</button>
      <button onClick={Dec}>Decreament</button>
      <button onClick={reset}>reset</button>
      count : {count}
    </>
  )
}

export default Hook
