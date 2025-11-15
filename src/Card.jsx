import React from 'react';
import profilePic from './profile.png';

function Card(){
  return(
  <div className="card">
    <img className="card-image" src={profilePic} alt="Card Image" />
    <h3 className='card-title'>Card Profile</h3>
    <p className='card-text'>This is a card component.</p>
  </div>
  );

}
export default Card;