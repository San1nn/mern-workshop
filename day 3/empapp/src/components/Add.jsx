import { Button, TextField } from '@mui/material'
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

const Add = () => {
  var [input,setinput]=useState({Name:"",Age:"",Dept:"",Salary:""})
  var navigate=useNavigate()
  var location=useLocation()
  console.log(location)
 
  const inputHandler=(e) => {
    setinput({...input,[e.target.name]:e.target.value})
    console.log(input)
  }

  const addData=() => {
    if (location.state !== null){
      //update
    axios.put('http://localhost:3000/update/'+location.state.e._id,input)
    .then((res) => {
      alert(res.data)
      navigate('/view')
    })
  } 
  else{
    axios.post('http://localhost:3000/add',input)
    .then((res) => {
      alert(res.data)
      navigate('/view')
    })
  }
}
  if(location.state != null){
        
        useEffect(() => {
      setinput({
        ...input,
        Name:location.state.e.Name,
        Age:location.state.e.Age,
        Dept:location.state.e.Dept,
        Salary:location.state.e.Salary
      })
    },[])
  }
  
  

  
  return (
    <div>
        <h2>Add Employee</h2><br/>
      <TextField id='name'label="Name" variant="outlined"
      name="Name"
      value={input.Name}
      onChange={inputHandler}
      /><br/><br/>
      

      <TextField label="age" variant="outlined" 
      name="Age"
      value={input.Age}
      onChange={inputHandler}
      /><br/><br/>


      <TextField label="department" variant="outlined" 
      name="Dept"
      value={input.Dept}
      onChange={inputHandler}
      /><br/><br/>


      <TextField label="salary" variant="outlined" 
      name="Salary"
      value={input.Salary}
      onChange={inputHandler}
      /><br/><br/>

      <Button variant="contained" onClick={(addData)}>add</Button>

    </div>
  )
}

export default Add
