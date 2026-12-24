import express from "express"
import checktoken from "../meddlewares/checkToken.js"
import { createCategories, deleteCategory, getCategories, updateCategory } from "../controllers/Category.controllers.js"

const router = express.Router()

router.post('/', checktoken, createCategories)

router.post('/',checktoken, updateCategory)

router.post('/',checktoken, deleteCategory)

router.get('/',checktoken, getCategories)


export default router
