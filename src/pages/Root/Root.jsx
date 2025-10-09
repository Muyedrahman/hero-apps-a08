import React from 'react';
import Navbar from '../../components/Header/Navbar';
import { Outlet } from 'react-router';
import Footer from '../../components/Footer/Footer';
import Banner from '../../components/Banner/Banner';

const Root = () => {
    return (
        <div className='flex flex-col min-h-screen'>
           <Navbar></Navbar> 
           {/* max-w-screen-xl mx-auto w-full md:px-8 lg:px-12  */}
           <div className='flex-1 px-8 py-10 '>
            <Outlet></Outlet>
           </div>
           <Footer></Footer>
        </div>
    );
};

export default Root;