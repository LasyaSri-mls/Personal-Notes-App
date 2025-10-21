const exp=require('express');
const { default: mongoose } = require('mongoose');
const app=exp();

const userApp=require('./APIs/UserApi')
const cors=require('cors');

app.use(cors());

require('dotenv').config();
const port=process.env.PORT || 4000;

mongoose.connect(process.env.DBURL)
.then(()=>{
    app.listen(port,()=>{console.log(`Server lisening to the port ${port}... `)})
    console.log("MongoDB is connected to the server")
})
.catch(err => console.log("Error in connecting to the database",err))

//middleware
app.use(exp.json());

app.use('/user',userApp)


//error handler for express async handler
app.use((err,req,res,next)=>{
    console.log("err obj in express error handler",err)
    res.send({message:err.message})
})
