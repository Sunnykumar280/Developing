const express = require("express")

const authRouter = express.Router()

const userModel = require('../models/user.model')






const authRouter = require('./routes/auth.routes')



app.use(express.json())


authRouter.post("/register", async(res, req)=>{
    const { name, email, password } = req.body
//the password we get from fronted we are going to check

const isUserEmailExists = await userModel.findOne({email})
if(isUserEmailExists) {
    return res.statusCode(409).json({
        message: "User already Exists"
    })
}
//if user not exists with that email then we are going to create the user

const user = await userModel.create({
    name,
    email,
    password : crypto.createHash('sha25').update(password).digest('hex')
})
//yaha ab humlog ka user create ho ho jayega toh hum token create karengge hence hum 
//package install karenge ek npm i jsonwebtoken
//uske baad humlog token create karenge 
const token = jwt.sign({
    id: user._id,

},process.env.JWT_SECRET , { expiresIn: '1h' }
)

//now token create ho gya hain ab humlog wo token ko user ke pass bhejenge 
//user ko bhejna hain toh cookie bhejna hga humloog ko 
res.cookie("token", token)
res.status(201).json({
    message: "User registered successfully",
    user: {
        name: user.name,
        email: user.email,
    }
})

})

authRouter.post("/get-me", async (req, res)=>{
    //this is for checking the user who is sending the request

    const token = req.cookies.token

    const decoded = jwt.verify(token, process.env.JWT_SECRET)


    const user = await userModel.findById(decoded.id)


    res.json({
        name : user.name,
        email: user.email,
    })
})

//Token is expired  in only 1 hr so that we are going to create the Login api so that another token will create 

authRouter.post("/login", async (req, res)=>{
    //desconstruct the information from fronted
    const { email, password} = req.body

//now first i am going to check whether this email is used for id creation or not or may be the  sender is just doing tukka for that email
const user = await userModel.findOne({ email })
if(!user){
    return res.status(404).json({
        message : "USER IS NOT FOUND"
    })

}
//the password that come from fronted that user provided is in normal for so that we are not able to compare it with hasPass
//Now we are converting the pass again to hash for checking

const hash = crypto.createHash('sha256').update(password).digest('hex')


//console.log(hash)

const isPasswordValid = hash === user.password

if(!isPasswordValid){
    res.status(401).json({
        message: "Invalid Password"
    })
}
//but if the password is correct then we need to generate the token for login
const token = jwt.sign({
    id: user._id,
}, process.env.JWT_SECRET, {expiresIn: "1h" })

//now the token is created then i should send the cookie to user for his use



res.cookie('token', token)


res.json({
    message: "User is logged in successfully",
    user: {
        name: user.name,
        email: user.email,
    }
})


})

//after this login api is created then i will go to postmnan and in loginapi i simply send the userid and password and boom check it



module.exports = app
