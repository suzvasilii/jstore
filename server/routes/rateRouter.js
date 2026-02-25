const Router = require('express')
const rateContoroller = require('../controllers/rateController')
const router = new Router()

router.post('/', rateContoroller.rate)
router.get('/', rateContoroller.getRate)
module.exports= router
