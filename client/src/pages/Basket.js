import {useContext, useEffect, useMemo, useState} from "react";
import {observer} from "mobx-react-lite";
import {delFromBasket, fetchBasketDevices} from "../http/basketApi";
import {Context} from "../index";
import ItemInBasket from "../components/ItemInBasket";
import {useNavigate} from "react-router-dom";
import {LOGIN_ROUTE} from "../utils/consts";

const Basket = observer(() => {

    const [devices, setDevices] = useState([])
    const [isFetching, setIsFetching] = useState(true)
    const {user} = useContext(Context)
    console.log(user.basketId, '<-bask')
    useEffect(() => {
        fetchBasketDevices(user.basketId)
            .then(data=>{
            setDevices(data)
        })
            .catch(err=>console.log(err))
            .finally(()=> setIsFetching(false))

        }, []);
    async function del(deviceId, basketId = user.basketId){
        setIsFetching(true)
        delFromBasket(deviceId, basketId).then(data=>{
            fetchBasketDevices(user.basketId).then(data=>{
                setDevices(data)
            })
                .catch(err=>console.log(err))
                .finally(()=>setIsFetching(false))
        })
    }
    return (
        <div>
            {isFetching ? <div>Fetching</div> : <ItemInBasket devs={devices} del={del}/>}
        </div>
    )
})
 
export default Basket