import React from 'react';

const Card = ({ image, title, description, buttonText }) => {

  const cardStyle = {
    width: '250px',
    margin: '30px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
    borderRadius: '20px',
    overflow: 'hidden',
    fontFamily: 'Arial, sans-serif',
    backgroundColor: '#a4a82cad',
  };

  const imageStyle = {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    
  };

  const contentStyle = {
    padding: '5px',
  };

  const titleStyle = {
    fontSize: '15px',
    fontWeight: 'bold',
  };

  const descriptionStyle = {
    fontSize: '15px',
    color: '#242426ff',
    marginBottom: '5px',
  };

  const buttonStyle = {
    padding: '5px 5px',
    backgroundColor: '#121211ff',
    color: 'red',
    borderRadius: '50px',
    cursor: 'pointer',
    alignSelf: 'center',
  };

  return (
  
    <div style={cardStyle}>
      <img src={image} alt="Card" style={imageStyle} />
      <div style={contentStyle}>
        <div style={titleStyle}>{title}</div>
        <div style={descriptionStyle}>{description}</div>
        <button style={buttonStyle}>{buttonText}</button>
      </div>
    </div>
  );
};

export default Card;
