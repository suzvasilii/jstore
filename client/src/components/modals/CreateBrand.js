import React, {useState} from 'react';
import {Button, Form, Modal} from "react-bootstrap";
import {createBrand, createType} from "../../http/deviceApi";

const CreateBrand = ({show, onHide}) => {
    const [value, setValue] = useState('')
    const addBrand = ()=>{
        createBrand({name:value}).then(data=>setValue(''))
            .catch(error=>console.log(error))
            .finally(()=>setValue(''))
        onHide()
    }
    return (
        <Modal show={show} onHide={onHide}>
            <Modal.Header closeButton>
                <Modal.Title>Add a new brand</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Form>
                    <Form.Control
                        value={value}
                        onInput={(e)=>setValue(e.target.value)}
                        placeholder="enter a name of brand"/>

                </Form>
            </Modal.Body>
            <Modal.Footer>
                <Button variant="primary" onClick={addBrand}>
                    Save Changes
                </Button>
            </Modal.Footer>
        </Modal>
    );
};

export default CreateBrand;