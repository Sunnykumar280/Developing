const mongoose = require("mongoose")

 const noteSchema = new mongoose.Schema({
    title:String,
    Description:String
})

//when i want to create lots of notes thatsway 
// i will set this in that why i will set this in that container 
//syntax mongoose("namewhich i want to give to notes", put that container of schema )
const noteModel = mongoose.model("notes",noteSchema)

modules.exports = noteModel


