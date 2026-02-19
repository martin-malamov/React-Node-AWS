import React from 'react';
import { Link } from 'react-router-dom';

const HomeScreen = () => {
    return (
        <div className='home-container'>
            <h1>Welcome to the Home Screen!</h1>
            <p>This is the public area of the application.</p>
            <Link to="/login">Go to Login</Link>
        </div>
    )
}

export default HomeScreen;