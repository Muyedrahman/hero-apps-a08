import React from 'react';
import { PiGooglePlayLogoLight } from "react-icons/pi";
import { FaAppStoreIos } from "react-icons/fa6";
import googlePlay from '../../assets/google-play-store.png'
import appStore from '../../assets/App-Store.png'
import heroApp from '../../assets/hero.png'

const Banner = () => {
    return (
        <div>
            <div className='text-center flex flex-col items-center justify-center '>
                <h1 className='font-bold text-[72px]'>We Build <br /> <span className='text-purple-600'>Productive</span> Apps</h1>
                <p className='mt-4 text-gray-500 text-lg'>At HERO.IO , we craft innovative apps designed to make everyday life simpler, smarter, and more exciting. <br /> Our goal is to turn your ideas into digital experiences that truly make an impact.</p>

                <div className='my-10'>
                     <a href="https://play.google.com/store/games?hl=en"
                target='_blank'
                >
                    <button className='btn m-2 '>
                        <img className='size-8' src= {googlePlay} alt="" />
                    
                    Google Play
                    
                </button>
                </a>

                 <a href="https://www.apple.com/app-store/"
                target='_blank'
                >
                    <button className='btn m-2'>
                        <img className='size-8' src={appStore} alt="" />
                    
                    App Store
                    
                </button>
                </a>

                </div>

               
               
                
                <div>
                <img src= {heroApp} alt="" />

            </div>
         </div>
         {/* rgb banar */}

         <div
         style={{background: "linear-gradient(125.07deg, rgba(99, 46, 227, 1), rgba(159, 98, 242, 1) 100%)",
            
         }}
          className=' text-white py-10 '>

            <h1 className='text-3xl md:text-4xl font-bold text-center mb-12'>Trusted by Millions, Built for You</h1>

             <div className='flex flex-col md:flex-row justify-center items-center gap-20 text-center'>
              
              
            <div>
                <small>Total Downloads</small>
                <h1 className='text-[64px] font-bold mt-2'>29.6M</h1>
                <small>21% more than last month</small>
            </div> 
               {/* 2 */}
            <div>
                <small>Total Reviews</small>
                <h1 className='text-[64px] font-bold mt-2'>906K</h1>
                <small>46% more than last month</small>
            </div>    
            <div>
                <small>Active Apps</small>
                <h1 className='text-[64px] font-bold mt-2'>132+</h1>
                <small>31 more will Launch</small>
            </div>    
         </div>

         </div>

        


            </div>

        //     <div>
        //         <img src= {heroApp} alt="" />

        //     </div>
        // </div>
    );
};

export default Banner;