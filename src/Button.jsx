import React from 'react';

function Button({ text, onClick }) {
  return (
    <button onClick={onClick}>
      Click Me
    </button>
  );
}

export default Button;
