const jwt = require('jsonwebtoken')

const checkToken = (req, res, next) =>{
    const token = localStorage.getItem('token')
    const valid = jwt.verify(token, process.env.SECRET_KEY)
    res.json({valid})
    next()
}

module.exports = checkToken