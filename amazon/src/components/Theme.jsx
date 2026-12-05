import React, { useContext } from 'react';
import ThemeContext from '../context/ThemeContext';
import UserContext from '../context/UserContext';




const Theme = () => {

    const { dark, toggleTheme } = useContext(ThemeContext);

    return (
        <div style={{
            backgroundColor: dark ? 'black' : 'white',
            color: dark ? 'white' : 'black',
            padding: '30px'
        }}>

            <h2>{dark ? 'Dark Mode' : 'Light Mode'}</h2>

            <button onClick={toggleTheme}>
                Change Theme
            </button>



        </div>
    );
};


export default Theme;
