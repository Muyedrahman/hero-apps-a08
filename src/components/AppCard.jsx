import React from 'react';
import downLod from '../assets/Download.png'
import star from '../assets/Star.png'
import { Link } from 'react-router';

const AppCard = ({allApp}) => {
    const{title, image, downloads, ratingAvg, id} = allApp;
    return (
      <Link to={`/app/${id}`}>

        <div className="card bg-base-100 p-4 shadow-sm hover:scale-104 transition ease-in-out">
  <figure className='h-57 overflow-hidden'>
    <img className=' object-cover'
      src={image}
      alt="Shoes" />
  </figure>
  <div className="card-body  text-center">
    <h2 className="card-title justify-center">{title}</h2>
     {/* card-actions justify-between */}
    <div className="flex justify-center items-center gap-4">

      <button className="btn bg-[#F1F5E8]">
        <img className='size-5' src={downLod} alt="" />
         {downloads}</button>
         <button className="btn bg-[#FFF0E1]"> 
        <img className='size-5' src= {star} alt="" />
        {ratingAvg}</button>
 

  
      
     
    </div>
  </div>
</div>

</Link>
    );
};

export default AppCard;