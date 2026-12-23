import express from 'express'
import User from '../model/User.js'
import jwt from 'jsonwebtoken'
import checktoken from '../meddlewares/checkToken.js'
import isAdmin from '../meddlewares/isAdmin.js'


const router = express.Router()

const mkypassword = "ky@234"

router.post('/signUp', async (req, res) => {
    try {
        const { name, email, password } = req.body
        if (!name || !email || !password) {
            return res.status(400).json({ success: false, msg: 'All fields are required.' })
        }
        const existingUser = await User.findOne({ email })

        if (existingUser) {
            return res.status(409).json({ success: false, msg: 'Email aready exists' })
        }


        await User.create({ name, email, password, role:"admin" })
        return res.status(201).json({ success: true, msg: "User is Created." })

    } catch (error) {
        return res.status(500).json({ success: false, msg: 'Try again later.' })
    }

})






router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body
        if (!email || !password) {
            return res.status(400).json({ success: false, msg: 'All fields are required.' })
        }
        const existingUser = await User.findOne({ email })

        if (!existingUser) {
            return res.status(404).json({ success: false, msg: 'User not found' })
        }

        if (existingUser.password !== password) {
            return res.status(404).json({ success: false, msg: 'Password in not correct' })
        }

        const token = jwt.sign({ userId: existingUser.id,role:existingUser.role }, mkypassword)
        console.log(token);
        res.cookie("jwtToken", token, {
            httpOnly: true,
            sameSite: "strict"
        })

        return res.status(200).json({ success: true, msg: "Successful." })
    } catch (error) {
        return res.status(500).json({ success: false, msg: 'Try again later.' })
    }
})

router.get("/crunntuser",checktoken, async (req, res) => {
    console.log(req.user);
    const loggeduser = await User.findById(req.user.userId).select("-password")
    
    return res.status(200).json(loggeduser)


})



export default router
