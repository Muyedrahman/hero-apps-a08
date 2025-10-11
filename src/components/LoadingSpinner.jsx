import React from 'react';

const LoadingSpinner = ({ count = 3 }) => {
    return (
        <div className='flex gap-2 justify-center items-center'>
           

            {Array.from({ length: count }).map((_, index) => (
                <span key={index} className="loading loading-infinity loading-xl">LOADING</span>
            ))}
        </div>
    );
};

export default LoadingSpinner;