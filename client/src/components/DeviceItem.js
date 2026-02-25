import React, {useContext} from 'react';
import {Card, Col} from "react-bootstrap";
import {Image} from "react-bootstrap";
import star from "../assets/star.png"
import {useNavigate} from "react-router-dom";
import {DEVICE_ROUTE} from "../utils/consts";


const DeviceItem = ({device}) => {
    const history = useNavigate()
    return (
        <Col md={3} className="mt-2" onClick={()=>history(DEVICE_ROUTE+'/'+device.id)}>
            <Card>
                <Image width={150} height={150} src={"http://localhost:7000/"+device.img}/>
                <div className="d-flex justify-content-between align-items-center mt-2">
                    <div className="text-black-50">Samsung</div>
                    <div className="d-flex align-items-center">
                        <div>{device.raiting}</div>
                        <Image src={star} width={20} height={20}/>
                    </div>
                </div>
                {device.name}
            </Card>
        </Col>
    );
};

export default DeviceItem;