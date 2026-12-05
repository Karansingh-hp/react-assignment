
import React, { useContext } from 'react';
import AuthContext from '../context/AuthContext';

const Login = () => {

    const { login, setLogin } = useContext(AuthContext);

    return (
        <div>
            <h2>Q4. Login Status</h2>

            {login ? (
                <>
                    <h3>Welcome! You are logged in.</h3>

                    <button onClick={() => setLogin(false)}>
                        Logout
                    </button>
                </>
            ) : (
                <button onClick={() => setLogin(true)}>
                    Login
                </button>
            )}

        </div>
    );
};

export default Login;
