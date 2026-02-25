const {BasketDevice, Basket, Device} = require("../models/models");

class BasketController{
    async addDevice(req,res,next){
        try {
            const {basketId, deviceId} = req.body
            console.log(deviceId, basketId)
            const device = await BasketDevice.create({basketId, deviceId})
            if (device) {
                return res.status(200).json(device)
            } else return res.json({message: 'not found'})
        } catch (err){
            console.log(err)
        }
    }

    async getDevices(req,res,next){
        try {
            const {basketId} = req.params
            console.log(basketId, "<-this iin basketContorller.js")
            const ud = []
            const basketDevice = await BasketDevice.findAll({where: {basketId}})
            if (basketDevice.length > 0){
                const forUser = []
                const devices = await Device.findAll()
                //id, deviceId
            for (let bd=0; bd<basketDevice.length; bd++){
                for (let d =0; d< devices.length; d++){
                    if (basketDevice[bd].deviceId === devices[d].id){
                        forUser.push(devices[d])
                    }
                }
            }

            res.json(forUser)

            } else {
                return res.json({err:"корзина пустая"})
            }

        }catch (err){

        }
    }

    async getBasketIdByUser(req,res,next){
         try {
             const {userId} = req.params

             const {id} = await Basket.findOne({where: {userId}})
             if (id) {
                 return res.status(200).json(id)
             } else return res.status(404).json({message: 'not found'})
         }catch (err){
             res.json({err:err.message})
         }
    }

    async delDevice(req, res, next){
        const {deviceId, basketId} = req.body
        try {
            console.log(deviceId, basketId, "<-this in del dev")
            const del = await BasketDevice.destroy({where: {basketId, deviceId}})
            if (del) {
                return res.json({status: true})
            } else return res.json({status: false})
        } catch (err){
            console.log(err)
        }
    }
}

module.exports = new BasketController()