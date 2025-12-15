// using input take we make task when we write the text it will print on screen automatically:

import React, { useState } from 'react'

const Onchange = () => {
    //by useState
    let [myname, setmyname] = useState("")

    let changeinp=(e)=>{
        //console.log(e);
        //console.log(e.target);
        console.log(e.target.value);
        setmyname(e.target.value)
    }
  return (
    <>
      <input type='text' onChange={changeinp}></input>
      Name : {myname}
    </>
  )
}

export default Onchange
