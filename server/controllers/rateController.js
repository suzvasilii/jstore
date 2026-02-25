const {Raiting, Device} = require("../models/models");


class RateController{
    async rate(req,res,next){
        try{
            const {rate,userId,deviceId} = req.body
            const duble = await Raiting.findOne({where:{userId, deviceId}})
            if (duble){
               return  res.json(0)
            }
            console.log(rate,userId,deviceId)
            const ratingDev = await Raiting.create({rate,userId,deviceId})
            if (ratingDev) {
                let rates = await Raiting.sum('rate',{where:{deviceId}})
                let ratesCount = await Raiting.count({where:{deviceId}})
                await Device.update({raiting:Math.ceil(rates/ratesCount)}, {where:{id:deviceId}})
                return res.json(rates/ratesCount)

            } else return res.json(0)
        } catch (e){
            return res.json({mess:e.message})
        }

    }

    async getRate(req,res,next){
        try{
            const {id} = req.query
            console.log(id)
            const rates = await Raiting.sum('rate',{where:{deviceId:id}})
            //const countRates = await Raiting.count({where:{deviceId:id}}).then(async (data)=>{
                if (rates){
                    const devForRate = await Device.update({rating:rates}, {where:{id}})
                    res.json(devForRate.raiting)
                } else return res.json({mess:'failed'})
        }catch (er){
            console.log(er)
        }
    }
}

module.exports = new RateController()