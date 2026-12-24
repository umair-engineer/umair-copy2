
import Product from '../model/Product.js'



export const createProducts= async (req, res) => {
    try {
        console.log("Data received:", req.body)

        const { name, size, price, category } = req.body

        const newProduct = await Product.create({
            name,
            size,
            price: Number(price),
            categoryId: category
        })

        return res.status(201).json({
            msg: "Product created successfully",
            data: newProduct
        })

    } catch (error) {
        console.log("Product Error:", error.message)

        return res.status(500).json({
            error: error.message
        })
    }
}


export const updateProducts= async (req, res) => {
    const { name, size, price, category, _id } = req.body
    await Product.findByIdAndUpdate(_id, { name, size, price, categoryId: category })
    return res.json({ msg: 'Product is Updated.' })
}



export const deleteProduct= async (req, res) => {
    const { id } = req.body
    await Product.findByIdAndDelete(id)
    return res.json({ msg: 'Product is Deleted.' })
}


export const getProducts= async (req, res) => {

    const products = await Product.find().populate('categoryId')
    return res.json(products)
}
