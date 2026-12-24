import express from 'express'
import checktoken from '../meddlewares/checkToken.js'
import isAdmin from '../meddlewares/isAdmin.js'
import { crunntuser, login, signUp } from '../controllers/auth.controllers.js'

const router = express.Router()

const mkypassword = "ky@234"

router.post('/signUp',signUp)


router.post('/login',login)


router.get("/crunntuser",checktoken, crunntuser)



export default router
