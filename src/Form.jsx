import React, { useState } from 'react'

const Form = () => {
    //here we use two input fields :
    let [myname,setmyname]=useState("")
    let [myage,setmyage]=useState("")
    let [mycity,setmycity]=useState("")
    let [mycollage, setmycollage]=useState("")
    let changeInputName=(e)=>{
        // console.log(e.target.value)
        setmyname(e.target.value)
    }
    let changeInputAge=(e)=>{
        // console.log(e.target.value)
        setmyage(e.target.value)
    }
    let changeInputCity=(e)=>{
        // console.log(e.target.value)
        setmycity(e.target.value)
    }
  return (
    <>
        Enter Name : <input type='text' placeholder='enter your name'  onChange={changeInputName} value={myname}></input>
        <br></br><br></br>
        Enter Age : <input type='text' placeholder='enter your age'  onChange={changeInputAge} value={myage}></input>
        <br></br><br></br>
        Enter City : <input type='text' placeholder='enter your city'  onChange={changeInputCity} value={mycity}></input>
        <br></br><br></br>
        Enter Collage Name : <input type='text' placeholder='enter your collage name'  onChange={(e)=>{setmycollage(e.target.value)}} value={mycollage}></input>


        <p>My name is {myname} , i am {myage} years old from {mycity}.</p>
        <p>Collage Name : {mycollage} </p>
    </>
  )
}

export default Form


//in recent it act like uncontrol component means browser handle the component
//so we use value={varibale of usestate} to make it control component handle by react
//to reduce the number of code line we use inline js function on 'onChange'
//syntax-->Enter City : <input type='text' placeholder='enter your city' onChange={(e)=>{setmycity(e.target.value)})} value={mycity}></input>
