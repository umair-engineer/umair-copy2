import express from "express"
import cors from "cors"
import Connectdb from "./dbconnection.js"
import user from "./UserModel.js"
import product from "./product.js"


const app = express()
Connectdb()
app.use(cors())
app.use(express.json())



// app.post("/SignUp", async (req, res) => {
//     const { name, email, password } = req.body;

//     const existingUser = await user.findOne({ email })
//     if (existingUser) {
//         return res.send("email is already tacken")
//     }
//     await user.create({ name: name, email: email, password: password })

//     return res.send("Sucessfull")       
//     console.log(req.body);
//     res.send("data  is  running")
// })





// app.post("/signUp",async (req,res)=>{
// const {name,email,password}=req.body;
// const existinguser = await user.findOne({email})
// if (existinguser){
//     return res.send("email is already taken")
// }
// await user.create({name:name,email:email,password:password})
// return res.send("Sucessfull")

// })

app.post("/signUp", async (req, res) => {
    const { name, email, password } = req.body;
    const existinguser = await user.findOne({ email })
    if (existinguser) {
        return res.send("email is already tacken")
    }
    await user.create({ name: name, email: email, password: password })
    return res.send("Sucessfull")
})


// app.post("/LogIn", async (req, res) => {
//     const { email, password } = req.body;

//     const existingUser = await user.findOne({ email })
//     if (!existingUser) {
//         return res.send("your email is not founded")
//     }
//     if (existingUser.password == password) {
//         return res.send("Invalid Password")
//     }
//     return res.send("Sucssfuly Created")
// })



app.post("/LogIn",async(req,res)=>{
    const {email,password}=req.body;

    const existingUser= await user.findOne({email})
if (!existingUser) {
// return res.send("your email is not founded")    
return res.json({
    msg:"your email is not founded",
    success:false
})
} 
if (existingUser.password !== password) {
    // return res.send("Invalid Password")
return res.json({
    msg:"invalid password",
    success:false
})
}
// return res.send("Sucssfuly Created")
return res.json({
    msg:"Sucssfuly Created",
    success:true
})
})





app.post("/dashbord", async (req, res) => {
    const {   productName, price, quantity } = req.body;
    await product.create({productName,price,quantity })
    return res.send("Sucessfull")
})


app.get("/productSend", async (req, res) => {
    const allProduct =await product.find()
    return res.json(allProduct)
})





app.listen(5000, () => {

    console.log("Backend is runing");

})
