const mongoose=require('mongoose');
const notes = require('./NotesModel');


const UserModelSchema = mongoose.Schema({
    userId:{
        type:String,
        required:true
    },
    firstName:{
        type:String,
        required:true,
    },
    lastName:{
        type:String,
        required:true,

    },
    email:{
        type:String,
        required:true,
    }
},{"strict":"throw"})

let User=mongoose.model('user',UserModelSchema);

module.exports=User;