import React from 'react';
import Button from './Button';
import Badge from './Badge';
import Counter from './Counter';
import Greetings from './Greetings';
import Card from './Card';
import UserList from './userList';

function App() {
  const handleClick = () => {
    alert('Button clicked!');
  };

  return (
    <div>
      <Button text="Click Me" onClick={handleClick} /> <br />
      <Badge text="New " />
      <Badge text="Shoes " />
      <Badge text="Limited Edition" />
      <Counter />
      <Greetings />
      <Card />
      <UserList />

    </div>
    
  );
}

export default App
