import { useState, useRef } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

export default function App() {
  const [items, setItems] = useState([]);
  const inputItem = useRef(0)
  const newItems = () => {
    const typedItem = inputItem.current.value;

    setItems([...items,typedItem]);

    inputItem.current.value = "";


  };

  return (
    <div>
      <h1>My List</h1>
      <div>
        <input ref = {inputItem} 
        placeholder = "Enter an item" />
        <button onClick = {newItems} >+</button>
      </div>
      <ul>
        {items.map((textString, indexNumber) => (
          <li key={indexNumber}>{textString}</li>
        ))}
      </ul>
    </div>
  );
}