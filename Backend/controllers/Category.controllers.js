
import Category from "../model/Category.js"



export const createCategories=async (req, res) => {
    const { name } = req.body
    await Category.create({ name })
    return res.json({ msg: 'Category is created.' })
}


export const updateCategory =  async (req, res) => {
    const { name, _id } = req.body
    await Category.findByIdAndUpdate(_id, { name })
    return res.json({ msg: 'Category is Updated.' })
}


export const deleteCategory= async (req, res) => {
    const { id } = req.body
    await Category.findByIdAndDelete(id)
    return res.json({ msg: 'Category is Deleted.' })
}


export const getCategories= async (req, res) => {
    try {
        const category = await Category.find()
        return res.status(200).json(category)

    } catch (error) {
        return res.status(500).json({ msg: 'try again later.' })
    }

}