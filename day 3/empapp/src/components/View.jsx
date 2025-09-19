import { Button, Table, TableContainer, } from '@mui/material'
import React, { use, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const View = () => {
  var navigate=useNavigate()
  var [emp,setemp]=useState([])
  axios.get('http://localhost:3000/view')
  .then ((res) => {
    setemp(res.data)
    console.log(res.data)
  })
  const Del=(id) => {
   axios.delete('http://localhost:3000/delete/'+id)
   .then(() => {
    alert('deleted')
   })
  }   
  const Edit=(e) => {
    navigate("/",{state:{e}})
  }
  return (
    <div>
     
        <TableContainer>
             <Table sx={{ minWidth: 650 }} aria-label="simple table" border={2}>
            <thead>
                <tr>
                    <th>name</th>
                    <th>age</th>
                    <th>department</th>
                    <th>salary</th>
                </tr>
            </thead>
            <tbody>
                {emp.map((e) => {
                    return(
                      <tr >
                            <td>{e.Name}</td>
                            <td>{e.Age}</td>location
                            <td>{e.Dept}</td>
                            <td>{e.Salary}</td>
                            <Button onClick={() => {Del(e._id)}}>Delete</Button>
                            <Button onClick={() => {Edit(e)}}>edit</Button>
                        </tr>
                    )
                }
                )}
            </tbody>
            </Table>
        </TableContainer>
              
    </div>
  )
}

export default View
