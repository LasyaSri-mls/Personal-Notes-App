const mongoose=require('mongoose')


const NotesModelSchema=new mongoose.Schema({
    userId:{
        type:String,
        required:true
    },
    notesId:{
        type:String,
        required:true,

    },
    title:{
        type:String,
        required:true,

    },
    category:{
        type:String,
        required:true,
    },
    content:{
        type:String,
        required:true,

    },
    dateOfCreation:{
        type:String,
        required:true,

    },
    dateOfModification:{
        type:String,
        required:true,

    }
},{"strict":"throw"})


let Notes=mongoose.model('notes',NotesModelSchema)

module.exports=Notes;
