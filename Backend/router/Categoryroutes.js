import express from "express"
import Category from "../model/Category.js"
import checktoken from "../meddlewares/checkToken.js"

const router = express.Router()

router.post('/categories',checktoken, async (req, res) => {
    const { name } = req.body
    await Category.create({ name })
    return res.json({ msg: 'Category is created.' })
})

router.post('/updateCategory',checktoken, async (req, res) => {
    const { name, _id } = req.body
    await Category.findByIdAndUpdate(_id, { name })
    return res.json({ msg: 'Category is Updated.' })
})

router.post('/deleteCategory',checktoken, async (req, res) => {
    const { id } = req.body
    await Category.findByIdAndDelete(id)
    return res.json({ msg: 'Category is Deleted.' })
})

// router.get('/categories',checktoken,async (req, res) => {
//     const categories = await Category.find()
//     return res.json(categories)
// })

router.get('/categories', checktoken, async (req, res) => {
    try {
        const category = await Category.find()
        return res.status(200).json(category)

    } catch (error) {
        return res.status(500).json({ msg: 'try again later.' })
    }

})


export default router
