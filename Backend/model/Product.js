import mongoose from 'mongoose'

const ProductSchema = new mongoose.Schema({
    name: String,
    size: String,
    price: Number,
    categoryId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category'
    }
})

const Product = mongoose.model('Product', ProductSchema)

export default Product