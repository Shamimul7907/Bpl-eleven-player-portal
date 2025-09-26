import React, { use } from 'react';
import imgIcon from "../../assets/Group.png"
import countryImg from "../../assets/report 1.png"
const AvailablePlayers = ({ playersPromise }) => {

    const playersData = use(playersPromise)
    console.log(playersData);

    return (
      

      
      
      
      <div className='max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-5 '>
           
           {
            playersData.map(players=>            <div className="card bg-base-100 shadow-sm p-5 mt-3">
                <figure>
                    <img
                        src={players.player_image}
                        alt=""
                        className='w-full h-[300px] object-cover'
                        />
                        
                </figure>
                <div className="card-body">
                    <div className='flex'>
                        <img className='w-[20px] h-[25px] mr-2.5' src={imgIcon} alt="" />
                        <h2 className="card-title">{players.player_name}</h2>
                    </div>
                    <div className='flex justify-between items-center border-b-2 pb-2 border-gray-400'>
                        <div className='flex gap-3 mt-3 items-center'>
                            <img className='w-[15px] h-[15px]' src={countryImg} alt="" /> <p className='text-gray-400'>{players.player_country}</p>
                        </div>
                        <div><button className='btn'>{players.playing_role}</button></div>
                    </div>
                    
                   <div className='flex justify-between items-center font-bold'>
                    <span>Rating</span>
                    <span>{players.rating}</span>
                   </div>
                   
                    <div className='flex justify-between items-center mt-4'>
                    <span className='font-bold'>{players.batting_style}</span>
                    <span className='text-gray-400'>{players.bowling_style}</span>
                   </div>

                    <div className="card-actions mt-4 flex justify-between items-center">
                        <p className='font-bold'>Price: ${players.price_usd_est}</p>
                        <button className="btn">Choose player</button>
                    </div>
                </div>
            </div>)
           }


           

        </div>
    );
};

export default AvailablePlayers;