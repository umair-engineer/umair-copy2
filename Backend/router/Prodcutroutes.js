import express from 'express'
import Product from '../model/Product.js'
import checktoken from '../meddlewares/checkToken.js' 

const router = express.Router()


router.post('/onlyproducts',checktoken, async (req, res) => {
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
})


router.post('/updateProducts',checktoken, async (req, res) => {
    const { name, size, price, category, _id } = req.body
    await Product.findByIdAndUpdate(_id, { name, size, price, categoryId: category })
    return res.json({ msg: 'Product is Updated.' })
})

router.post('/deleteProduct',checktoken, async (req, res) => {
    const { id } = req.body
    await Product.findByIdAndDelete(id)
    return res.json({ msg: 'Product is Deleted.' })
})


router.get('/products',checktoken, async (req, res) => {

    const products = await Product.find().populate('categoryId')
    return res.json(products)
})

router.get('/product', checktoken, async (req, res) => {
    console.log(req.user, 'from get products');

    const products = await Product.find().populate('categoryId')
    return res.status(200).json(products)
})



export default router