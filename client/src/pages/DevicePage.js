import {Button, Card, Col, Container, Image, Row} from "react-bootstrap";
import {useContext, useEffect, useState} from "react";
import {Context} from "../index";
import {useParams} from "react-router-dom";
import star from '../assets/star.png'
import {fetchDevice, fetchRate, rateDevice} from "../http/deviceApi";
import {addToBasket} from "../http/basketApi";
const DevicePage = () =>{
    const {user} = useContext(Context)
    const {id} = useParams()
    const [rate, setRate] = useState(0)
    const [device, setDevice] = useState({info:[]})
    useEffect(() => {
        fetchDevice(id).then(data=> {
            setDevice(data)
            setRate(data.raiting)
        })
    }, []);
    const description = []
    const rates = [1,2,3,4,5]
    async function doRate(rate){
        rateDevice(user.basketId, id, rate).then(data=> {
            if (data != 0){
                setRate(data)
            } else {
                alert('u already rate this!')
            }

        })
    }
    const addToCart = async () =>{
        const formData = new FormData()
        formData.append("deviceId", `${id}`)
        formData.append("basketId", `${user.basketId}`)

        addToBasket(formData).then(data=>alert("Success")).catch(err=>{console.log(err)})
    }
    return (
        <Container className="mt-3">
            <Row>
                <Col md={4}>
                    <Image width={300} height={300} src={'http://localhost:7000/'+device.img} />
                </Col>
                <Col md={4} className="">
                    <Row className="d-flex flex-column align-items-center">
                        <h2 style={{textAlign:"center"}}>{device.name}</h2>
                        <div
                            className="d-flex justify-content-center align-items-center"
                            style={{background:`url(${star}) no-repeat center center`,backgroundSize:'contain', width:240, height:240, fontSize:45}}
                        >
                            {rate}
                        </div>
                    </Row>
                </Col>
                <Col md={4}>
                    <Card
                    className="d-flex flex-column align-items-center justify-content-around"
                    style={{width:300, height:300,fontSize:32,border:"5px solid grey"}}
                    >
                        <h3>{device.price}</h3>
                        <Button variant={'outline-dark'}
                        onClick={addToCart}
                        >Add to cart</Button>
                    </Card>
                </Col>
            </Row>
            <div>Charackters:</div>
            <Row className="d-flex flex-column m-3">
                {device.info.map((info,index)=>
                    <Row key={info.id} style={{background:index%2 == 0 ? 'lightgrey':'white'}}>
                        {info.title}:{info.description}
                    </Row>
                )}
            </Row>
            <div>rate</div>
            {rates.map(r=> <button onClick={()=>doRate(r)}>{r}</button>)}
        </Container>
    )
}
 
export default DevicePage