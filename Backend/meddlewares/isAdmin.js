

const isAdmin = (req, res, next) => {
    const role = req.user.role
    if (role !== 'admin') {
        return res.status(400).json({
            msg: 'Only Admin is allowed'
        })
    }
    next()

}


export default isAdmin

