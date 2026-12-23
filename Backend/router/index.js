import express from "express"

import productRoutes from "./Prodcutroutes.js"
import categoryRoutes from "./Categoryroutes.js"
import authRoutes from "./Categoryroutes.js"
import userRoutes from './UserRoutes.js'
import LogoutRoutes from "./LogoutRoute.js"


const router = express.Router()


router.use('/products', productRoutes)
router.use('/categories', categoryRoutes)
router.use('/', authRoutes)
router.use('/users', userRoutes)
router.use('/logout', LogoutRoutes)

export default router