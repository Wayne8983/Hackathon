const mongoose = require("mongoose");
const notesSchema = new mongoose.Schema({
    noteId:{
        type:Number,
        required:true
    },
    text:{
        type:String,
        required:false
    }
},
{
    timestamps:{
        createdAt:true,
        updatedAt:false
    }
})


module.exports = mongoose.model("Notes",notesSchema);