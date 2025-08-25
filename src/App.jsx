import { useEffect, useRef, useState } from 'react';
import './App.css';
import createDeck from './utils/utils';

function App() {
  const playingCards = useRef([]);

  useEffect(() => {
    createDeck(playingCards);
  }, []);

  return (
    <>
      <h1></h1>
    </>
  );
}

export default App;
