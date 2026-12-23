import jwt from 'jsonwebtoken'


const checktoken = (req, res, next) => {

    try {
        const token = req.cookies.jwtToken

        if (!token) {
            return res.status(401).json({ msg: "token is  requrid" })

        }
        const decode = jwt.verify(token, "ky@234")
        req.user ={
           userId:decode.userId,
            role:decode.role
        } 
        console.log(decode.userId);
        next()
    }
    catch (error) {
        return res.status(401).json({ msg: "liviad token" })
    }
}
export default checktoken
