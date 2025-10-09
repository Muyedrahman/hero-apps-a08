import React from 'react';
import Navbar from '../../components/Header/Navbar';
import Footer from '../../components/Footer/Footer';

const ErrorPage = () => {
    return (
        <>
            <Navbar/>
            
                <h1>Oops, page not found! </h1>
            <p>The page you are looking for is not available.</p>
            <button className='btn '>Go Back!</button> 
        
            <Footer/>
        </>
    );
};

export default ErrorPage;