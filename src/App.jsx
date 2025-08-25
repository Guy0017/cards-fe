import { useEffect, useRef, useState } from 'react';
import './App.css';

function App() {
  const playingCards = useRef([]);

  useEffect(() => {
    createDeck();
    console.log(playingCards.current)
  }, []);

  function createDeck() {
    const deck = [];
    const jack = 11;
    const queen = 12;
    const king = 13;
    const ace = 1;

    for (let i = 1; i <= 13; i++) {
      const card = {
        name: i,
        suit: '',
        value: i,
      };

      if (i === ace) {
        card.name = 'ace';
        card.suit = 'spades';
      } else if (i === jack) {
        card.name = 'jack';
        card.suit = 'spades';
      } else if (i === queen) {
        card.name = 'queen';
        card.suit = 'spades';
      } else if (i === king) {
        card.name = 'king';
        card.suit = 'spades';
      } else {
        card['suit'] = 'spades';
      }

      deck.push(card);
    }

    playingCards.current = deck;
  }

  return (
    <>
      <h1></h1>
    </>
  );
}

export default App;
