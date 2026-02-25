import {$host} from "./index";
import {createDevice} from "./deviceApi";

export const getBasketIdByUser = async (userId) =>{
   const {data} = await $host.get('api/basket/get/'+userId)
    return data
}

export const fetchBasketDevices= async(basketId)=>{
    const {data} = await $host.get('api/basket/'+basketId);
    console.log(data, '<- this in fetcBasketDevices')
    return data
}

export const addToBasket = async (d_data) =>{
    const {data} = await  $host.post('api/basket/add', d_data)
    return data
}

export const delFromBasket = async (device, basketId) =>{
    console.log(device, basketId, "this in basketApi.js (21)")
    let formdata = new FormData()
    formdata.append('deviceId', device)
    formdata.append('basketId', basketId)
    const {data} = await $host.post('api/basket/remove', formdata)
    return data
}
