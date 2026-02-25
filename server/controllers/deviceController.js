const uuid = require('uuid')
const path = require('path')
const ApiError = require('../error/ApiError')
const {Device, DeviceInfo} = require('../models/models')
class DeviceContoller{

    async create(req, res, next){

        try {
            let {name, price, brandId,typeId, info} = req.body
            const {img} = req.files
            let fileName = uuid.v4()+'.jpg'
            img.mv(path.resolve(__dirname, '..', 'static', fileName))
            const device = await Device.create({name, price, brandId,typeId, img:fileName})
            if (info){
                info = JSON.parse(info)
                info.forEach(i => 
                    DeviceInfo.create({
                        title:i.title,
                        description: i.description,
                        deviceId:device.id
                    })
                )
            }
            
            return res.json(device)
        } catch (error) {
            next(ApiError.badRequest(error.message))
        }
        
    }

    async getOne(req,res){
        const {id} = req.params
        console.log(id)
        const device = await Device.findOne({
            where:{id},
            include:[{model:DeviceInfo, as:'info'}]
        })
        res.json(device)
    }

    async getAll(req,res){
        let {brandId, typeId, limit, page} = req.query
        page = page || 1
        limit = limit || 9
        let offset  =page * limit - limit
        let devices
        if (!brandId && !typeId){
            devices = await Device.findAndCountAll({limit, offset})
        }
        else if (!brandId && typeId){
            devices = await Device.findAndCountAll({where:{typeId}, limit, offset})
        }
        else if (brandId && !typeId){
            devices = await Device.findAndCountAll({where:{brandId}, limit, offset})
        }
        else if (brandId && typeId){
            devices = await Device.findAndCountAll({where:{typeId, brandId}, limit, offset})
        }
        res.json(devices)
    }
}

module.exports = new DeviceContoller()