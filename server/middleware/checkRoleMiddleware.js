const jwt = require('jsonwebtoken')

module.exports = function(role){
    return function(req, res, next){
        if (req.method === "OPTIONS"){
            next()
        }
        try {
            const token =  req.headers.authorization.split(' ')[1]
            console.log(token)
            if(!token){
                return res.status(401).json({message:"Not authorized"})
            }
            const decoded = jwt.verify(token, process.env.SECRET_KEY)
            console.log(decoded)
            req.user = decoded
            if (decoded.role !== role){
                return res.status(403).json({message:"Access denied"})
            }
            console.log('hello admin!')
            next()
        } catch (error) {
            console.log('this')
            res.status(401).json({message:"Not authorized"})
        }
    }
}