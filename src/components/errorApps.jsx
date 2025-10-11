import React from 'react';


import  errApp from '../assets/App-Error.png'
import { Link } from 'react-router';
import Navbar from './Header/Navbar';
import Footer from './Footer/Footer';




const errorApps = () => {

    return ( 


       <>
        <Navbar />

         <section className="py-14">

         <div style="flex flex-col items-center gap-14">

        <figure className="overflow-hidden">

          <img src={errApp} alt="App not found" />
        </figure>
         <div>
            <h2>
                The App you are requesting is not found on our system.  please try another apps
            </h2>
         </div>
        

         <Link className='bg-gradient-primary text-white mt-10'>
           Go Back!
         </Link>

         </div>
       </section>


        <Footer />
       </>




    );
};
export default errorApps;
