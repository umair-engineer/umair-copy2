import express from 'express'
import checktoken from '../meddlewares/checkToken.js' 
import Product from '../model/Product.js'
import { createProducts, deleteProduct, getProducts, updateProducts } from '../controllers/Products.controllers.js'

const router = express.Router()


router.post('/',checktoken, createProducts)


router.post('/',checktoken, updateProducts)

router.post('/',checktoken, deleteProduct)


router.get('/',checktoken, getProducts)


router.get('/product', checktoken, async (req, res) => {
    console.log(req.user, 'from get products');

    const products = await Product.find().populate('categoryId')
    return res.status(200).json(products)
})



export default router