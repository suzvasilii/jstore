import {Button, Card, Container, Form, Row} from "react-bootstrap";
import {NavLink, useNavigate} from "react-router-dom";
import {useLocation} from "react-router-dom";
import {LOGIN_ROUTE, REGISTRATION_ROUTE, SHOP_ROUTE} from "../utils/consts";
import {login, registration} from "../http/userApi";
import {useContext, useEffect, useState} from "react";
import {observer} from "mobx-react-lite";
import {Context} from "../index";
import basket from "./Basket";
import {getBasketIdByUser} from "../http/basketApi";



const Auth = observer(() =>{
    const history = useNavigate()
    const {user} = useContext(Context)
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const click = async ()=>{
        try {
            let data
            if (isLogin){
                data = await login(email, password)
            }else {
                data = await registration(email, password)
            }
            user.setBasketId(data.id)
            user.setUser(user)

            user.setIsAuth(true)
            history(SHOP_ROUTE)
        }catch (e){
            console.log(e)
        }
    }

    const location = useLocation()
    const isLogin = location.pathname === LOGIN_ROUTE
    return (
        <Container className="d-flex justify-content-center align-items-center"
        style={{height:window.innerHeight-54}}>
        <Card style={{width:600}} className='p-5'>
            <h2 className="m-auto">{isLogin?"Authorization":"Registration"}</h2>
            <Form className='d-flex flex-column'>
                <Form.Control
                    value={email}
                    className="mt-2"
                    placeholder="Enter your email..."
                    onChange={e=>setEmail(e.target.value)}
                />
                <Form.Control
                    value={password}
                    className="mt-2"
                    placeholder="Enter your password..."
                    onChange={e=>setPassword(e.target.value)}
                    type="password"
                />
                <Row className="d-flex justify-content-between mt-2">
                    {isLogin ?
                        <div>
                            Dont have the account? <NavLink to={REGISTRATION_ROUTE}>reg it!</NavLink>
                        </div>
                        : <div>
                            have account? <NavLink to={LOGIN_ROUTE}>log in!</NavLink>
                        </div>
                    }

                        <Button
                            onClick={click}
                        className="mt-2 align-self-end"
                        variant={'outline-primary'}>
                            {isLogin? 'Log in' : 'Log up'}
                    </Button>
                </Row>
            </Form>
        </Card>
        </Container>
    )
})
 
export default Auth