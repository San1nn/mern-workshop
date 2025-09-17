import { TextField } from '@mui/material'
import React from 'react'

const Signup = () => {
  return (
    <div>
        <h1> Signup Page</h1>
        <div class="signp">
    <TextField id="name" label="name" variant="standard" />
    <br></br>
    <TextField id="username" label="username" variant="standard" />
    <br></br>
     <TextField id="createpassword" label="new password" variant="standard" />
     <br></br>
     <TextField id="repassword" label="re-enter password" variant="standard" />
     <br></br><br></br><br></br>
     <button>register</button>
     </div>
    </div>
  )
}

export default Signup
