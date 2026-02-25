import {Navigate, Route, Routes, useNavigate} from "react-router-dom"
import { authRoutes, publicRoutes } from "../routes"
import Shop from "../pages/Shop"
import {useContext} from "react";
import {Context} from "../index";
import Auth from "../pages/Auth";
import {LOGIN_ROUTE} from "../utils/consts";
const AppRouter = () =>{
    const {user} = useContext(Context)
    const navigate = useNavigate()
    console.log(user.isAuth)
    return (
        <div>
           <Routes>
                {user.isAuth && authRoutes.map(({path, component})=>
                    <Route path={path} element={component} index={path} key={path}/>
                )}
                
                {publicRoutes.map(({path, component})=>
                    <Route path={path} element={component} index={path} key={{path}}/>
                )}
                <Route path="*" element={<Shop />}/>
           </Routes> 
        </div>
    )
}
 
export default AppRouter