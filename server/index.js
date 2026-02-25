const express = require('express')
require('dotenv').config()
const bodyParser = require('body-parser')
const sequelize = require('./db')
const models = require('./models/models')
const router = require('./routes/index')
const cors = require('cors')
const errorHandler = require('./middleware/ErrorHandlingMiddleware')
const fileUpload = require('express-fileupload')
const PORT = process.env.PORT || 5000
const path = require('path')
const checkToken = require('./middleware/checkToken')

const app = express()

app.use(express.json())
app.use(express.static(path.resolve(__dirname, 'static')))
app.use(fileUpload({}))
app.use(cors())
app.use('/api', router)
app.use(errorHandler)


const start = async ()=>{
    try {
        await sequelize.authenticate()
        await sequelize.sync()
    } catch (error) {
        console.log(error)
    }
}

app.listen(PORT, ()=>console.log('server started on port ' +PORT))

start()