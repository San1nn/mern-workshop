import React, {useState} from 'react'
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import axios from 'axios';
import { Grid } from '@mui/material';

const Product = () => {
    var [prod,setProduct]=useState([])
    axios.get("https://fakestoreapi.com/products")
    .then((res)=>{
        setProduct(res.data)
    })
  return (
    <div>
        <Grid container spacing={2}>
        {prod.map((prod)=>{
            return(
      <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image= {prod.image}
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {prod.title}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {prod.description}
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="small">Share</Button>
        <Button size="small">Learn More</Button>
      </CardActions>
    </Card>)})}
    </Grid> 
    </div>
  )
}

export default Product
