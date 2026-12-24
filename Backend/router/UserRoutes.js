import express from 'express'
import isAdmin from '../meddlewares/isAdmin.js'
import checkToken from '../meddlewares/checkToken.js'
import { createUsers, deleteUser, getusers, updataUser, crunntuser  } from '../controllers/User.controllers.js'


const router= express.Router()


router.post('/',checkToken,isAdmin, createUsers)


router.post('/',checkToken,isAdmin, updataUser)


router.post('/',checkToken,isAdmin, deleteUser)


router.get('/',checkToken,isAdmin, getusers)



router.get('/', checkToken, crunntuser)



export default router