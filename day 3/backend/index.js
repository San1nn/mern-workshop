//import 
const express = require('express')
require('./connection')
var empmodel= require('./models/employee')
var cors = require('cors')
//intialise function 
const app = express()

//middleware
app.use(express.json())
app.use(cors())

//create
app.get('/', (req, res) => {
    res.send('Hello World')
})

//add api
app.post('/add',async(req,res) => {
    try{
        await empmodel(req.body).save()
        res.send('data added')
    }catch(error){
        console.log(error)
    }
})

//add api
app.get('/view',async(req,res) => {
    try{
        const value= await empmodel.find()
        res.send(value)
    }catch(error){
        console.log(error)
    }
})
app.get('/about', (req,res) => {
    res.send('About Page')
})

//server listen on port 3000


app.delete('/delete/:id', async(req,res) => {
    try{
        await empmodel.findByIdAndDelete(req.params.id)    
        res.send("data deleted")


    }catch(error){
        console.log(error)
    }
})

app.put('/update/:id', async(req,res) => {
    try{
        await empmodel.findByIdAndUpdate(req.params.id,req.body)    
        res.send("data updated")


    }catch(error){
        console.log(error)
    }
})

app.listen(3000, () => {
    console.log('Server is running on port 3000');
}) 