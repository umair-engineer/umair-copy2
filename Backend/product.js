import mongoose from "mongoose";


const productSchema= new mongoose.Schema({
  productName:String,
  Price:String,
  quantity:String
})


const product =mongoose.model("product",productSchema)

export default product