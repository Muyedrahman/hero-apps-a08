import React from 'react';
import useApps from '../../hooks/useApps';

import AppCard from '../../components/AppCard';

const Apps = () => {
    const {apps} = useApps()
    return (
        <div>
            
            <div className='py-10 flex  items-center justify-between'>
                <h1 className='font-semi-bold text-[24px]'>(132)AppFound</h1>
                <button className='btn btn-outline'>search Apps</button>
            </div>

            <div className='grid grid-cols-1 md:grid-cols-4 gap-4'>
                
            {apps.map(allApp => (
                  <AppCard key={allApp.id} allApp={allApp}/>
            ))
            }
            </div>
            
        </div>
    );
};

export default Apps;
