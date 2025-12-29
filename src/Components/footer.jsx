import React from 'react';

const footerStyle = {
  background: '#222',
  color: '#fff',
  textAlign: 'center',
  padding: '0 2rem',
  left: '0',
  bottom: '0',
  width: '100%',
  Height:'40%',
};

const Footer = () => {
  return (
    <div style={footerStyle}>
      <p>© 2025 YourStoreName.   All rights reserved.</p>
    </div>
  );
};

export default Footer;