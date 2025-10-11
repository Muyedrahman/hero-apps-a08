import React from 'react';
import { useParams } from 'react-router';
import useApps from '../hooks/useApps';
import downLod from '../assets/Download.png'
import star from '../assets/Star.png'
import like from '../assets/like.png'
import BarChart from '../components/BarChart';

  import { ToastContainer, toast } from 'react-toastify';


const AppDetails = () => {


    const {id} = useParams();
    const {apps, loading} = useApps();
    
    const app = apps.find(a => String(a.id) === id)
    
    //  , description
    if (loading) return <p>Loading.....</p>
      const {title, image, ratings, companyName, description, downloads, ratingAvg, reviews} = app || {}
// handleAddToWishList 
    const handleAddToWishList = () => {

        const existingList = JSON.parse(localStorage.getItem('wishlist'))
    let updatedList = []
    if (existingList) {
        const isDuplicate = existingList.some(a => a.id === app.id)
        if (isDuplicate) return alert(`Yahoo !! Sm "${app.title}" instal`)
        updatedList = [...existingList, app]
    }
    else {
        updatedList.push(app)
    }
toast("Wow so easy!")
        localStorage.setItem('wishlist', JSON.stringify(updatedList))
    }

    return (
       
 <div>


 <div className='flex shadow-md bg-base-100 overflow-hidden'>
           

           <figure className='w-1/3 h-64'>
            <img
            // hover:scale-105 transition-transform duration-300
            className='w-full h-full object-cover md:object-contain'
            src={image}
            alt="Shoes" />
           </figure>

            <div className='w-2/3 p-6 flex flex-col justify-between'>
                <div className='border-b border-gray-400 pb-3 mb-3'>
                    <h3 className='text-5xl font-bold mb-3'> {title}</h3>
                    <p className='mb-5'><small className='text-gray-400'>Developed by </small><span className='text-blue-700'>{companyName}</span></p>
                </div>
                {/* 3div */}
                <div className='flex gap-10'>
                    <div>
                        <img className='size-8' src={downLod} alt="" />
                        <small>Downloads</small>
                        <h2 className='text-4xl'>{downloads}</h2>
                    </div>
                    <div>
                        <img className='size-8' src={star} alt="" />
                        <small>Average Ratings</small>
                        <h2 className='text-4xl'>{ratingAvg}</h2>
                    </div>
                    <div>
                        <img className='size-8' src={like} alt="" />
                        <small>Total Reviews</small>
                        <h2 className='text-4xl'>{reviews}</h2>
                    </div>

                   
 
                </div>
               <div className='flex'>
                <ToastContainer />

                 <button onClick={handleAddToWishList} className='btn my-5 bg-green-400 text-white'>Install Now (291 MB)</button>
               </div>
            </div>

        
               
               
            

            
        </div>

        {/* chart */}
        <BarChart ratings={ratings}/>


{/* Descriptione section */}
      <section className="pb-10 p-9 mt-6 shadow-md bg-base-100 overflow-hidden">
        <h4 className="heading-4 mb-4">Description</h4>
        <p>{description}</p>
      </section>

 </div>

       







    );
};

export default AppDetails;