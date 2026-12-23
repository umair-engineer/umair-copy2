import mongoose from "mongoose";


const Connectdb= async ()=>{
    await mongoose.connect("mongodb://localhost:27017/1122")
console.log("mongodb is connected");

}

export default Connectdb