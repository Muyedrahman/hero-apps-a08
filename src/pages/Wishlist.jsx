import React, { useEffect, useState } from 'react';
import downLod from '../assets/Download.png'
import star from '../assets/Star.png'



const Wishlist = () => {
    const [wishlist, setWishlist] = useState([]);
    const [sortOrder, setSortOrder] = useState('none')

    useEffect(() => {
        const savedList = JSON.parse(localStorage.getItem('wishlist'))
        if (savedList) setWishlist(savedList)
    }, [])

    if(!wishlist.length) return<p>no data available</p>





    const sortedItem = ( () => {

        if(sortOrder === 'price-asc') {
            return [...wishlist].sort((x, y) => x.size - y.size)
        }
        else if (sortOrder === 'price-desc'){
            return [...wishlist].sort((x, y) => y.size - x.size)
        }
        else{
           return wishlist
        }


    }) ()








       
    // 
    const handleRemove = (id) => {
         const existingList = JSON.parse(localStorage.getItem('wishlist'))
    let updatedList = existingList.filter(a => a.id !== id)
    
//    for ui updet
        setWishlist(updatedList)

        localStorage.setItem('wishlist', JSON.stringify(updatedList))

    }



    return (
        <div className='space-y-6'>
           

             <div className='text-center p-8 flex flex-col items-center justify-center'>
            <h1 className='font-bold text-[48px]'>Your Installed Apps</h1>
                <p className='mt-4 text-gray-500 text-lg'>Explore All Trending Apps on the Market developed by us</p>
            </div>


            <div className='py-5 flex  items-center justify-between'>
                        <h1 className='font-semibold text-[24px]'><span>({sortedItem.length})</span> App Found</h1>
                       
                           
              
                         
                  
                 <label className='form-control w-full max-w-xs'>

                     <select value={sortOrder} className='select select-bordered'
                  onChange={e => setSortOrder(e.target.value)}>

                    <option value="none">Sort By Size</option>
                    <option value="price-asc">Low-&gt;High</option>
                    <option value="price-desc">High-&gt;Low</option>

                  </select>


                 </label>
            </div>
            {/* maping Card*/}
        <div className='space-y-3.5'>

                {sortedItem.map(a => 

                <div key={a.id} className="card card-side bg-base-100 shadow-sm">
            <figure>
              <img
              className='w-40 object-cover'
                src={a.image}
                alt="Movie" />
            </figure>
            <div className="card-body">
              <h2 className="card-title">{a.title}</h2>
              
              {/*9M ,5, 258MB  */}
              <div className='flex gap-10'>
                 <div className='text-green-400'>
                     <img className='size-5 bg-green-500' src={downLod} alt="" />
                    
                     <h2 className=''>{a.downloads}</h2>
                 </div>
                 <div className=' bg-[#FFF0E1]'>
                     <img className='size-5' src={star} alt="" />
                    
                     <h2 className=''>{a.ratingAvg}</h2>
                 </div>
                 <div>
                    
                    
                     <h2 className=''>{a.size} MB</h2>
                 </div>
              
                                 
               
                </div>


              <div className="card-actions justify-end">
                <button
                onClick={() => handleRemove(a.id)}
                 className="btn bg-green-600 text-white">Uninstall</button>
              </div>
            </div>

         </div>)}

     </div>


         

{/* parent d */}
        </div>



// 2
 )
//  1
}   

export default Wishlist;