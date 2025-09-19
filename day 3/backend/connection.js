const mongoose = require('mongoose');

//connect to MongoDB
mongoose.connect('mongodb+srv://saninn:saninn@cluster0.j0jtwby.mongodb.net/ICT?retryWrites=true&w=majority&appName=Cluster0')
.then(() =>  console.log("connected"))
.catch((err) => console.log(err))
