
import React, { useContext } from 'react';
import UserContext from '../context/UserContext';

const Navbar = () => {

    const name = useContext(UserContext);

    return <h3>Navbar: Welcome {name}</h3>;
};

const Profile = () => {

    const name = useContext(UserContext);

    return <h3>Profile: {name}</h3>;
};

const User = () => {

    return (
        <div>
            <h2>Q2. User Name Display</h2>
            <Navbar />
            <Profile />
        </div>
    );
};

export default User;
