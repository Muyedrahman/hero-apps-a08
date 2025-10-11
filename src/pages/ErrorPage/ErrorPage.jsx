import React from 'react';
import Navbar from '../../components/Header/Navbar';
import Footer from '../../components/Footer/Footer';






import pageNotFound from '../../assets/error-404.png'
import { Link } from 'react-router';


const ErrorPage = () => {
    return (
       <>
            <Navbar/>
            
              
    <section className="py-10">
        <div className='flex flex-col gap-18 items-center'>
            <figure className='overflow-hidden'>
                <img src={pageNotFound} alt="Page not found" />
            </figure>
            <div>
               <h2 className='font-bold text-[48px]'>Oops, page not found!</h2> 
               <p className='text-gray-500 text-lg'>The page you are looking for is not available.</p>
            </div>
            <Link className='bg-gradient-primary text-white -mt-10'>
            <button className='btn btn-active btn-primary'>Go Back!</button>
            </Link>
        </div>


    </section>
        
            <Footer/>
        </>
    );
};

export default ErrorPage;