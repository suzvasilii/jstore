import React from 'react';

const ItemInBasket = (props) => {
    return (
        <div>
            {props.devs[0] == undefined ? <div>Empty</div> :
                props.devs.map(dev=>
                    <div>{dev.name} <button onClick={()=>props.del(dev.id)}>del</button></div>
                )}
        </div>
    );
};

export default ItemInBasket;