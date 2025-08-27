function createDeck(playingCards) {
  const deck = [];
  const suits = ['spades', 'hearts', 'clubs', 'diamonds'];
  const jack = 11;
  const queen = 12;
  const king = 13;
  const ace = 1;

  for (const suit of suits) {
    for (let i = 1; i <= 13; i++) {
      const card = {
        name: i,
        value: i,
        suit,
      };

      if (i === ace) card['name'] = 'ace';
      else if (i === jack) card['name'] = 'jack';
      else if (i === queen) card['name'] = 'queen';
      else if (i === king) card['name'] = 'king';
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
    const max = copyDeck.length - 1;
    const min = 0;
    const randomIndex = Math.floor(Math.random() * (max - min) + min);

    const randomCard = copyDeck.splice(randomIndex, 1)[0];
    shuffledDeck.push(randomCard);
  }

  return shuffledDeck;
}

export default createDeck;
