const Router = require('express')
const basketController = require('../controllers/basketController')
const router = new Router()

router.post('/add', basketController.addDevice)
router.get('/get/:userId', basketController.getBasketIdByUser)
router.get('/:basketId',basketController.getDevices)
router.post('/remove', basketController.delDevice)

module.exports= router
