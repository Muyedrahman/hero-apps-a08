import React, { useEffect, useState } from 'react';
import useApps from '../../hooks/useApps';
import AppCard from '../../components/AppCard';

import Search from "../../assets/search.png";


const Apps = () => {
    const {apps, loading} = useApps();
    const [search, setSearch] = useState('');
    


    const term = search.trim().toLocaleLowerCase();
    const searchedApps = term ? apps.filter(app => app.title.toLocaleLowerCase().includes(term)
    )
    : apps
    

    
    return (
         <div>
             <div className='text-center p-8 flex flex-col items-center justify-center'>
            <h1 className='font-bold text-[48px]'>Our All Applications</h1>
                <p className='mt-4 text-gray-500 text-lg'>Explore All Apps on the Market developed by us. We code for Millions</p>
            </div>
            
            <div className='py-5 flex  items-center justify-between'>
                <h1 className='font-semi-bold text-[24px]'><span>({searchedApps.length})</span> App Found</h1>

                {/* Search input */}
                <label className="input">
                    <img src={Search} alt="" />
  
                <input 
                value={search}
                onChange={(e) => setSearch(e.target.value)} 
                type="search" required placeholder="Search Apps" />
               </label>

       
            </div>




           
            {/*  Nom    Apps Found */}
        
            {searchedApps.length> 0 ? (
                <div className='grid grid-cols-1 md:grid-cols-4 gap-4'>
                    {searchedApps.map(allApp => (
                        <AppCard key={allApp.id} allApp={allApp} />
                    ))}
                </div>
            ) 
            : 
            (
                <div className="text-center mt-5 p-20 space-y-4">
                    <p className="text-gray-500 font-bold text-[38px]">No Apps Found</p>
                    <button
                        onClick={() => setSearch('')}
                        className="btn btn-primary"
                    >
                        Show All Apps
                    </button>
                </div>
            )}

             
            
        </div>
    );
};

export default Apps;
