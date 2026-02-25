import React, {useContext} from 'react';
import {Context} from "../index";
import {Navbar, Container, Nav, Button} from "react-bootstrap";
import {NavLink} from 'react-router-dom'
import {ADMIN_ROUTE, BASKET_ROUTE, LOGIN_ROUTE, SHOP_ROUTE} from "../utils/consts";
import {observer} from "mobx-react-lite";
import {useNavigate} from "react-router-dom";
const NavBar = observer(() => {
    const {user} = useContext(Context)
    const history = useNavigate()
    const logOut = () =>{
        user.setUser({})
        user.setIsAuth(false)
    }
    function checkUser(){
        if (!user.isAuth){
            history(LOGIN_ROUTE)
        } else history(BASKET_ROUTE)
    }
    return (
        <div>
            <Navbar bg="dark" data-bs-theme="dark">
                <Container>
                    <NavLink to={SHOP_ROUTE} style={{color:"white"}}>JStore</NavLink>
                    {user.isAuth
                        ?
                        <Nav className="ml-auto" style={{color:'white'}}>
                            <Button variant={"outline-light"} onClick={()=>history(ADMIN_ROUTE)}>
                                Admin-panel
                            </Button>
                            <Button variant={"outline-light"} style={{marginLeft:10}} onClick={checkUser}>
                                Basket
                            </Button>
                            <Button variant={"outline-light"} style={{marginLeft:10}} onClick={logOut}>
                                Out
                            </Button>
                        </Nav>
                        :
                        <Nav className="ml-auto" style={{color:'white'}}>
                            <Button variant={"outline-light"} onClick={()=>history(LOGIN_ROUTE)}>Authorization</Button>
                        </Nav>
                    }
                </Container>
            </Navbar>
        </div>
    );
});

export default NavBar;