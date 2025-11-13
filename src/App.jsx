import React from 'react'
import { useRef } from 'react'
import './App.css';
import Button from './Button'; 

const App = () => {
  // light on -off
  let light = useRef('');

  let onHandler = () => {
    console.log(light.current.src = `https://www.w3schools.com/js/pic_bulbon.gif`);
  }

  let offHandler = () => {
    console.log(light.current.src = `https://www.w3schools.com/js/pic_bulboff.gif`);
  }

  let toggleHandler = () => {
    if (light.current.src.includes('bulboff')) {
      light.current.src = `https://www.w3schools.com/js/pic_bulbon.gif`;
    } else {
      light.current.src = `https://www.w3schools.com/js/pic_bulboff.gif`;
    }
  }

  return (
    <div>
      <button onClick={onHandler}>Turn on</button>
      <img ref={light} src="https://www.w3schools.com/js/pic_bulboff.gif" alt="" />
      <button onClick={offHandler}>Turn off</button>
      <button onClick={toggleHandler}>Toggle</button>
       <Button />
    </div>
  );
};

export default App;
