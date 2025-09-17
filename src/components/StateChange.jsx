import { TextField, Button } from '@mui/material';
import React from 'react'

const StateChange = () => {

  const [a, seta] = React.useState("mister");
  const [b, setb] = React.useState("");

  const handleInputChange = (e) => {
    setb(e.target.value);
  }

  const handleButtonClick = () => {
    seta(b);
  }

  return (
    <div>
      <h1>welcome {a}</h1>
      <TextField
        variant='standard'
        value={b}
        onChange={handleInputChange}
      />
      <Button
        variant="contained"
        onClick={handleButtonClick}
        style={{ marginLeft: '10px' }}
      >
        Change
      </Button>
    </div>
  )
}

export default StateChange