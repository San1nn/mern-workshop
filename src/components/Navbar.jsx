import { AppBar, Button, Toolbar } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div>
      <AppBar> 
        <Toolbar>
           
        <Link to="/login">
        <Button variant='contained' color='success'>Login</Button>
        </Link>&nbsp;&nbsp;
        
        <Link to="/">
        <Button variant='contained' color='success'>Signup</Button>
        </Link>&nbsp;&nbsp;

        <Link to="/table">
        <Button variant='contained' color='success'>table</Button>
        </Link>&nbsp;&nbsp;

        <Link to="/State">
        <Button variant='contained' color='success'>State</Button>
        </Link>&nbsp;&nbsp;

        <Link to="/count">
        <Button variant='contained' color='success'>Counter</Button>
        </Link>&nbsp;&nbsp;

        <Link to="/three">
        <Button variant='contained' color='success'>Three</Button>
        </Link>&nbsp;&nbsp;

        <Link to="/product">
        <Button variant='contained' color='success'>Product</Button>
        </Link>&nbsp;&nbsp; 
        
        </Toolbar>
        </AppBar>
        <br></br><br></br><br></br>
        <br /><br />
    </div>
  )
}

export default Navbar
