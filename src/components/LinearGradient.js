import React from 'react';

const LinearGradient = ({ data }) => {
  const boxStyle = {
    width: 180,
    margin: 'auto'
  };
  const gradientStyle = {
    backgroundImage: `linear-gradient(to right, ${data.fromColor} , ${data.toColor})`,
    height: 20,
    borderRadius: 10
  };
  
  return (
    <div>
      <div style={{ ...boxStyle, ...gradientStyle }}></div>
    </div>
  );
};

export default LinearGradient;
