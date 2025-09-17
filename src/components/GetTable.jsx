import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'
import axios from 'axios'
import React, {useState} from 'react'

const GetTable = () => {
  var[user,setuser]=useState([])
  axios.get("https://jsonplaceholder.typicode.com/users")
  .then((res)=>{
    setuser(res.data)
  })
  return (
    <div>
      <TableContainer>
        <Table sx={{ minWidth: 650, border: '1px solid black' }}>
            <TableHead>
                <TableRow>
                    <TableCell>Name</TableCell>
                    <TableCell>Username</TableCell>
                    <TableCell>city</TableCell>
                    <TableCell>Email</TableCell>
                    
                </TableRow>
            </TableHead>
            <TableBody>
              {user.map((val) => (
                <TableRow key={val.id}>
                    <TableCell>{val.name}</TableCell>
                    <TableCell>{val.username}</TableCell>
                    <TableCell>{val.address.city}</TableCell>
                    <TableCell>{val.email}</TableCell>
                </TableRow>
              ))}
            </TableBody>

        </Table>
      </TableContainer>
    </div>
  )
}

export default GetTable
