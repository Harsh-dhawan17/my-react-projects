import React from 'react';

function Greetings() {
  const now = new Date();
  const hours = now.getHours();
  let greeting;

  if (hours < 12) {
    greeting = 'Good Morning';
  }
  else if (hours < 18) {
    greeting = 'Good Afternoon';
  }
  else {
    greeting = 'Good Evening';
  }
  return (
    <h2>{greeting}!</h2>
  );
}

export default Greetings;