import {Col, Container, Row} from "react-bootstrap";
import TypeBar from "../components/TypeBar";
import BrandType from "../components/BrandType";
import DeviceList from "../components/DeviceList";
import {observer} from "mobx-react-lite";
import {useContext, useEffect} from "react";
import {Context} from "../index";
import {fetchBrands, fetchDevices, fetchTypes} from "../http/deviceApi";
import {data} from "react-router-dom";
import Pages from "../components/Pages";
import {getBasketIdByUser} from "../http/basketApi";

const Shop = observer(() =>{
    const {device} = useContext(Context)
    useEffect(() => {
        //getBasketIdByUser(data.id).then(id=>user.setBasketId(id)).catch(err=>console.log(err))
        fetchTypes().then(data=>device.setTypes(data))
        fetchBrands().then(data=>device.setBrands(data))
        fetchDevices(null, null, 1,3).then(data=>{
            device.setDevices(data.rows)
            device.setTotalCount(data.count)
        })
    }, []);

    useEffect(() => {
        fetchDevices(device.selectedType.id, device.selectedBrand.id, device.page,2).then(data=>{
            console.log(data)
            device.setDevices(data.rows)
            device.setTotalCount(data.count)
        })
    }, [device.page, device.selectedType, device.selectedBrand]);
    return (
            <Container>
                <Row>
                    <Col md={3}>
                        <TypeBar/>
                    </Col>
                    <Col md={9}>
                        <BrandType/>
                        <DeviceList/>
                        <Pages/>
                    </Col>
                </Row>
            </Container>
    )
})
 
export default Shop