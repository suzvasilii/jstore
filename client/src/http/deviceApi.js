import {$authHost, $host} from "./index";

export const createType = async (type)=>{
    console.log(localStorage.getItem('token'))
    const {data} = await $authHost.post('api/type', type)
    return data;
}

export const fetchTypes = async ()=>{
    const {data} = await $host.get('api/type')
    return data;
}

export const createBrand = async (brand)=>{
    const {data} = await $host.post('api/brand', brand)
    return data;
}

export const fetchBrands = async ()=>{
    const {data} = await $host.get('api/brand')
    return data;
}

export const createDevice = async (device)=>{
    const {data} = await $host.post('api/device', device)
    return data;
}

export const fetchDevices = async (typeId, brandId, page, limit = 5)=>{
    const {data} = await $host.get('api/device', {params:{
            typeId, brandId, page, limit
        }})
    return data;
}

export const fetchDevice = async (id)=>{
    const {data} = await $host.get('api/device/'+id)
    return data;
}

export const rateDevice = async (userId, deviceId, rate)=>{
    let formData = new FormData()
    formData.append('rate',rate)
    formData.append('userId', userId)
    formData.append('deviceId', deviceId)
    const {data} = await $host.post('api/rate', formData)
    return data;
}

export const fetchRate = async(id)=>{
    const {data} =await $host.get('api/rate', {params:{id}})
    return data
}
