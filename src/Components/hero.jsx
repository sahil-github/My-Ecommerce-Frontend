import React from 'react';

const Hero = () => {

  return (
    <>
    <div style={heroStyle}>
        <img 
        src="\images\spaceTshirt.jpg" 
        alt="Hero Section"
        style={imageStyle1}
      />
     <img 
        src="\images\ttt.jpg"
        alt="Hero Section"
        style={imageStyle2}
      />
      <img 
        src="\images\ecom.webp"
        alt="Hero Section"
        style={imageStyle3}
      />
       <img 
        src="\images\imm4.jpg"
        alt="Hero Section"
        style={imageStyle4}
      />
      <img 
        src="\images\tgi.jpg"
        alt="Hero Section"
        style={imageStyle5}
      />
      </div>
</>   
  );
};
const heroStyle = {
   display: 'flex',
    alignItems: 'center',
    justifyContent:'center',
    overflow: 'hidden',
       height: '54vh',
       gap:'60px',
       margintop:'0',
       paddingtop:'0',
   };

  const imageStyle1 = {
    maxWidth: '15%',
    height: '80%',
    borderRadius: '10px',
  };
  const imageStyle2 = {
    maxWidth: '15%',
    height: '80%',
    borderRadius: '10px',
  };
  const imageStyle3 = {
    maxWidth: '15%',
    height: '80%',
    borderRadius: '10px',
  };
   const imageStyle4 = {
    maxWidth: '15%',
    height: '80%',
    borderRadius: '10px',
  };
   const imageStyle5 = {
    maxWidth: '15%',
    height: '80%',
    borderRadius: '10px',
  };


export default Hero;
