import React from 'react';
import Banner from '../../components/Banner/Banner';
import Apps from '../Apps/Apps';
import { Link} from 'react-router';
import AppCard from '../../components/AppCard';
import useApps from '../../hooks/useApps';
import LoadingSpinner from '../../components/LoadingSpinner';
// import useApps from '../../hooks/useApps';


const Home = () => {

    
    const  {apps, loading, error} = useApps()
    

    const featuredallApps = apps.slice(0, 8)
    //   console.log(apps);


    return (
        <div className=''>
            
            <Banner></Banner>
            <div className='text-center p-8 flex flex-col items-center justify-center'>
                <h1 className='font-bold text-[48px]'>Trending Apps</h1>
                <p className='mt-4 text-gray-500 text-lg'>Explore All Trending Apps on the Market developed by us</p>
            </div>

            {loading? (<LoadingSpinner />

            ) : (
            
                 <div className='grid grid-cols-1 md:grid-cols-4 gap-4'>
                
            
             {featuredallApps.map(allApp => (
                  <AppCard key={allApp.id} allApp={allApp}/>


            ))}
            
            </div>
            )
            }

            <div className='text-center p-7 flex flex-col items-center justify-center'>
                <Link className='btn btn-primary ' to='/apps'>Show All</Link>
            </div>

            {/* <Apps></Apps> */}  
        </div>
    );
};

export default Home;