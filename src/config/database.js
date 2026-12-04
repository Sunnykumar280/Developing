const mongoose = require("mongoose")

function connectToDb(){
    mongoose.connect(process.env.MONGO_URI)
//after connection with mongodb i will show the message
.then(()=>{
    console.log("Connnected to db")
})

}


modules.exports = connectToDb