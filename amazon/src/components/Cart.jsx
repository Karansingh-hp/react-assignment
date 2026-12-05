
import React, { useContext } from 'react';
import CartContext from '../context/CartContext';

const Navbar = () => {

    const { count } = useContext(CartContext);

    return <h3>Shopping Cart: {count}</h3>;
};

const Product = () => {

    const { count, setCount } = useContext(CartContext);

    return (
        <div>
            <h3>Product: Laptop</h3>
            <button onClick={() => setCount(count + 1)}>
                Add to Cart
            </button>
        </div>
    );
};

const Cart = () => {

    return (
        <div>
            <h2>Q5. Shopping Cart</h2>
            <Navbar />
            <Product />
        </div>
    );
};

export default Cart;
