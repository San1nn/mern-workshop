import { Button } from '@mui/material'
import React,{useState} from 'react'


const Counter = () => {

    const [count, setCount] = useState(0)

    const Plus = () => {
        setCount(count + 1)
    }
    const Minus = () => {
        setCount(count - 1)
    }

    return (
        <div>
            <Button
                variant='contained'
                onClick={Plus} >+</Button>

            <Button
                variant='contained'
                onClick={Minus} >-</Button>

            <h1>{count}</h1>
        </div>
    )
}

export default Counter
