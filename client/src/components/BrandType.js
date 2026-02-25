import React, {useContext} from 'react';
import {observer} from "mobx-react-lite";
import {Row, Card} from "react-bootstrap";
import {Context} from "../index";

const BrandType = observer(() => {
    const {device} = useContext(Context)
    return (
        <Row className='d-flex'>
            {device.brands.map(brand=>
                <Card
                key={brand.id}
                className="p-3"
                border={brand.id === device.selectedBrand.id ? 'danger' : 'light'}
                onClick={()=>device.setSelectedBrand(brand)}
                >
                    {brand.name}
                </Card>
            )}
        </Row>
    );
});

export default BrandType;