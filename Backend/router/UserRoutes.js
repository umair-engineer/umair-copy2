import express from 'express'
import User from '../model/User.js'
import isAdmin from '../meddlewares/isAdmin.js'
import checkToken from '../meddlewares/checkToken.js'


const router= express.Router()


router.post('/users',checkToken,isAdmin, async(req,res)=>{
    const {name,email, password}=req.body;
    await User.create({name,email,password})
    return res.status(201).json({msg:'User is Created.'})
})


router.post('/updataUser',checkToken,isAdmin,async(req,res)=>{
    const {name,email, password,_id}=req.body;
    await User.findByIdAndUpdate(_id,{name, email,password})
    return res.status(200).json({msg:'User is Updata.'})

})


router.post('/deleteUser',checkToken,isAdmin,async (req,res)=>{
    const {id}=req.body;
    await User.findByIdAndDelete(id)
    return res.status(200).json({msg:'User is Deleted'})
})


router.get('/getusers',checkToken,isAdmin, async(req,res)=>{
    try {
        const getusers= await User.find()
        return res.status(200).json(getusers)
    } catch (error) {
        return res.status(500).json({msg:'try again later'})
        
    }
})



router.get('/crunntuser', checkToken, async (req, res) => {
    try {
        const user = await User.findById(req.user.userId)
        return res.status(200).json(user)
    } catch (error) {
        return res.status(500).json({ msg: 'Try again later' })
    }
})



export default router