const Notes = require("../Models/db");
const id=0;
const allNotes = async(req,res)=>{
    try{
        const notes = await Notes.find({});
        res.status(200).json(notes);
    }catch(err){
        res.status(500).json({error:err.message});
    }
    
};
const addNotes = async(req,res)=>{
    try{
        const {text}=req.body;
        await Notes.create({
            noteId:id+1,
            text
        });
        res.status(201).json({message:"Created Succesfully"});        
    }catch(err){
        res.status(500).json({error:err.message});
    }

}




module.exports = {allNotes,addNotes};
