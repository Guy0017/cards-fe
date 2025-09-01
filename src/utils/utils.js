function createDeck(playingCards) {
  const deck = [];
  const suits = ['spades', 'hearts', 'clubs', 'diamonds'];

  for (const suit of suits) {
    for (let i = 1; i <= 13; i++) {
      const card = {
        value: i,
        suit,
      };

      if (i === 1) card['name'] = 'ace';
      else if (i === 11) card['name'] = 'jack';
      else if (i === 12) card['name'] = 'queen';
      else if (i === 13) card['name'] = 'king';
      else card['name'] = i;

      deck.push(card);
    }
  }

  const shuffledDeck = shuffle(deck);

  playingCards.current = shuffledDeck;
}

function shuffle(deck) {
  const copyDeck = [...deck];
  const shuffledDeck = [];

  while (copyDeck.length > 0) {
    const max = copyDeck.length;
    const min = 0;
    const randomIndex = Math.floor(Math.random() * (max - min) + min);

    const randomCard = copyDeck.splice(randomIndex, 1)[0];
    shuffledDeck.push(randomCard);
  }

  return shuffledDeck;
}

export default createDeck;
