import React from 'react';
import navImg from '../../assets/logo.png'
import coinImg from '../../assets/Icon.png'


const Navbar = () => {
    return (
        
                <div className="navbar bg-base-100 shadow-sm max-w-[1200px] mx-auto ">

        <div className="flex-1">
          <a className="btn btn-ghost text-xl"><img className='w-[60px] h-[60px]' src={navImg} alt="" /></a>
        </div>
        <div className="flex items-center">
          <span className='mr-2 font-bold'>600000000</span>
          <span className='mr-1 font-bold'>Coin</span>
          <img className='W-[20px] h-[20px]' src={coinImg} alt="" />
        </div>
      </div>
        
    );
};

export default Navbar;