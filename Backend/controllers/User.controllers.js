import User from "../model/User.js";



export const createUsers = async (req,res)=>{
    const {name,email, password}=req.body;
    await User.create({name,email,password})
    return res.status(201).json({msg:'User is Created.'})
}
export const updataUser = async(req,res)=>{
    const {name,email, password,_id}=req.body;
    await User.findByIdAndUpdate(_id,{name, email,password})
    return res.status(200).json({msg:'User is Updata.'})

}
export const deleteUser =async (req,res)=>{
    const {id}=req.body;
    await User.findByIdAndDelete(id)
    return res.status(200).json({msg:'User is Deleted'})
}
export const getusers = async(req,res)=>{
    try {
        const getusers= await User.find()
        return res.status(200).json(getusers)
    } catch (error) {
        return res.status(500).json({msg:'try again later'})
        
    }
}
export const crunntuser = async (req, res) => {
    try {
        const user = await User.findById(req.user.userId)
        return res.status(200).json(user)
    } catch (error) {
        return res.status(500).json({ msg: 'Try again later' })
    }
}