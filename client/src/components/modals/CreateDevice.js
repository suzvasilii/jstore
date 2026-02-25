import React, {useContext, useEffect, useState} from 'react';
import {Button, Col, Dropdown, Form, Modal, Row} from "react-bootstrap";
import {Context} from "../../index";
import {observer} from "mobx-react-lite";
import {createDevice, fetchBrands, fetchDevices, fetchTypes} from "../../http/deviceApi";

const CreateDevice = observer(({show, onHide}) => {
    useEffect(() => {
        fetchTypes().then(data=>device.setTypes(data))
        fetchBrands().then(data=>device.setBrands(data))
        fetchDevices().then(data=>device.setDevices(data.rows))
    }, []);
    const {device} = useContext(Context)
    const [name, setName] = useState('')
    const [price, setPrice] = useState(0)
    const [file, setFile] = useState(null)
    const [brand, setBrand] = useState(null)
    const [type, setType] = useState(null)
    const [info, setInfo] = useState([])
    const addInfo = () =>{
        setInfo([...info, {title:'', description:'', number:Date.now()}])
    }
    const removeInfo = (number) =>{
        setInfo(info.filter(i=>i.number !== number))
    }
    const selectFile = e =>{
        setFile(e.target.files[0])
    }

    const changeInfo=(key, value, number)=>{
        setInfo(info.map(i=>i.number === number ? {...i, [key]:value} : i))
    }

    const addDevice = () =>{
        const formData = new FormData()
        formData.append('name', name)
        formData.append('price', `${price}`)
        formData.append('img', file)
        formData.append('brandId', device.selectedBrand.id)
        formData.append('typeId', device.selectedType.id)
        formData.append('info', JSON.stringify(info))
        createDevice(formData).then(data=>onHide())
    }


    return (
        <Modal show={show} onHide={onHide}>
            <Modal.Header closeButton>
                <Modal.Title>Add a new device</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Form>
                    <Dropdown>
                        <Dropdown.Toggle>{device.selectedType.name || "choose a type"}</Dropdown.Toggle>
                        <Dropdown.Menu>
                            {device.types.map(type=>
                                <Dropdown.Item key={type.id}
                                onClick={()=>device.setSelectedType(type)}>
                                    {type.name}
                                </Dropdown.Item>
                            )}
                        </Dropdown.Menu>
                    </Dropdown>
                    <Dropdown className="mt-2">
                        <Dropdown.Toggle>{device.selectedBrand.name || "choose a brand"}</Dropdown.Toggle>
                        <Dropdown.Menu>
                            {device.brands.map(brand=>
                                <Dropdown.Item key={brand.id} onClick={()=>device.setSelectedBrand(brand)}>
                                    {brand.name}
                                </Dropdown.Item>
                            )}
                        </Dropdown.Menu>
                    </Dropdown>
                    <Form.Control className="mt-3"
                    placeholder='input device name'
                    value={name}
                     onChange={e=> setName(e.target.value)}
                    />
                    <br/><p>Цена:</p>
                    <Form.Control className="mt-3" placeholder='input device payment'
                        type="number"
                        value={price}
                         onChange={e=>setPrice(Number(e.target.value))}

                    />
                    <Form.Control className="mt-3" placeholder='input device photo'
                        type="file"
                                  onChange={selectFile}
                    />
                    <hr/>
                    <Button
                        variant={'outline-dark'}
                        onClick={addInfo}
                    >Add new property
                    </Button>
                    {info.map(i=>
                        <Row className="mt-2" key={i.number}>
                            <Col md={4}>
                                <Form.Control
                                 onChange={(e)=>changeInfo('title', e.target.value, i.number )}
                                placeholder="enter name of the property"
                                />
                            </Col>
                            <Col md={4}>
                                <Form.Control
                                    onChange={(e)=>changeInfo('description', e.target.value, i.number )}
                                    placeholder="enter description of the property"
                                />
                            </Col>
                            <Col md={4}>
                                <Button variant={"outline-danger"}
                                onClick={()=>removeInfo(i.number)}>
                                    Del
                                </Button>
                            </Col>
                        </Row>
                    )}
                </Form>
            </Modal.Body>
            <Modal.Footer>
                <Button variant="secondary">
                    Close
                </Button>
                <Button variant="primary"
                onClick={addDevice}
                >
                    Save Changes
                </Button>
            </Modal.Footer>
        </Modal>
    );
});

export default CreateDevice;