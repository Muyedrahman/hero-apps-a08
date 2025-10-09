import React from 'react';
import logo from '../../assets/logo.png'
import { IoLogoGithub } from "react-icons/io";
import { NavLink } from 'react-router';

const Navbar = () => {
    const links = <>

    <li className='m-2'>
     <NavLink to='/'> Home</NavLink>
    </li>

    <li className='m-2'>
      <NavLink to='/apps'> Apps</NavLink>
    </li>

    <li className='m-2'>
      <NavLink to='/wishlist'> Installation</NavLink>
                
    </li>
    
    </>


    return (
        <div className="navbar bg-base-100 shadow-sm">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">

        {links}

      </ul>
    </div>
    <a className="btn btn-ghost text-xl">
        <img src= {logo} className='h-8 w-8' alt="Logo" />
        <span className='text-[#632ee3]'>HERO.IO</span>
    </a>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">

       {links}

    </ul>
  </div>
  <div className="navbar-end">
    
    <a href="http://github.com/Muyedrahman"
    target='_blank'
    
    >
        <button className="btn btn-primary">
     <IoLogoGithub size={20}/>   
      Contribute
 </button>
    </a>
    
  </div>
</div>
    );
};

export default Navbar;