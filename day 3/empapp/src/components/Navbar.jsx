import { AppBar,Toolbar,Button } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'



const Navbar = () => {
  return (
    <div>
    <AppBar>
        <Toolbar>
            <h4>Employee Management System</h4>&nbsp;&nbsp;&nbsp;&nbsp;
           <Link to="/">
           <Button variant="contained">add</Button>&nbsp;&nbsp;&nbsp;&nbsp; 
           </Link>
            
            <Link to="/view">
            <Button variant="contained">view</Button>&nbsp;&nbsp;&nbsp;&nbsp;
            </Link> 

        </Toolbar>
    </AppBar>
    </div>
  )
}

export default Navbar
