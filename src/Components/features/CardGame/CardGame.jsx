import  { useState, useEffect } from 'react';
import './CardGame.css';

const cardsData = [
  { id: 1, emoji: '🍎' },
  { id: 2, emoji: '🍎' },
  { id: 3, emoji: '🍌' },
  { id: 4, emoji: '🍌' },
  { id: 5, emoji: '🍇' },
  { id: 6, emoji: '🍇' },
  { id: 7, emoji: '🍓' },
  { id: 8, emoji: '🍓' },
  { id: 9, emoji: '🍉' },
  { id: 10, emoji: '🍉' },
  { id: 11, emoji: '🥝' },
  { id: 12, emoji: '🥝' },
  { id: 13, emoji: '🍍' },
  { id: 14, emoji: '🍍' },
  { id: 15, emoji: '🍒' },
  { id: 16, emoji: '🍒' },
];

function shuffleArray(array) {
  return array
    .map(value => ({ value, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ value }) => value);
}

const CardGame = () => {
  const [cards, setCards] = useState(() => shuffleArray(cardsData));
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [currentPlayer, setCurrentPlayer] = useState(1);
  const [scores, setScores] = useState({ 1: 0, 2: 0 });
  const [message, setMessage] = useState(`Խաղացող 1-ի հերթն է`);

  const handleCardClick = (index) => {
    if (
      flipped.length === 2 ||
      flipped.includes(index) ||
      matched.includes(index)
    ) {
      return;
    }
    setFlipped([...flipped, index]);
  };

  useEffect(() => {
    if (flipped.length === 2) {
      const firstCard = cards[flipped[0]];
      const secondCard = cards[flipped[1]];

      if (firstCard.emoji === secondCard.emoji) {
        setMatched((prev) => [...prev, flipped[0], flipped[1]]);
        setScores((prev) => ({
          ...prev,
          [currentPlayer]: prev[currentPlayer] + 1,
        }));
        setMessage(`Խաղացող ${currentPlayer} գտավ զույգ! Խաղա շարունակիր:`);
        setFlipped([]);
        // Խաղացողը շարունակում է հերթը
      } else {
        setMessage(`Խաղացող ${currentPlayer}-ի հերթն ավարտվեց:`);
        setTimeout(() => {
          setFlipped([]);
          const nextPlayer = currentPlayer === 1 ? 2 : 1;
          setCurrentPlayer(nextPlayer);
          setMessage(`Խաղացող ${nextPlayer}-ի հերթն է`);
        }, 1000);
      }
    }
  }, [flipped, cards, currentPlayer]);

  useEffect(() => {
    if (matched.length === cards.length) {
      // Խաղը ավարտվեց
      if (scores[1] > scores[2]) {
        setMessage(`Խաղը ավարտվեց: Խաղացող 1 հաղթեց!`);
      } else if (scores[2] > scores[1]) {
        setMessage(`Խաղը ավարտվեց: Խաղացող 2 հաղթեց!`);
      } else {
        setMessage(`Խաղը ավարտվեց: Պարտիան ավարտվեց հավասարությամբ:`);
      }
    }
  }, [matched, scores, cards.length]);

  const resetGame = () => {
    setCards(shuffleArray(cardsData));
    setFlipped([]);
    setMatched([]);
    setCurrentPlayer(1);
    setScores({ 1: 0, 2: 0 });
    setMessage(`Խաղ սկսվեց: Խաղացող 1-ի հերթն է`);
  };

  return (
    <div className="card-game-container">
      <h2>Հիշողության խաղ (2 խաղացող, 16 քարտ)</h2>
      <p className="message">{message}</p>
      <div className="scores">
        <span className='vl'>Խաղացող 1  {scores[1]} միավոր</span>
        <span className='vl'>Խաղացող 2  {scores[2]} միավոր </span>
      </div>
      <div className="game-board">
        {cards.map((card, index) => {
          const isFlipped = flipped.includes(index) || matched.includes(index);
          return (
            <div
              key={index}
              className={`card ${isFlipped ? 'flipped' : ''}`}
              onClick={() => handleCardClick(index)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') handleCardClick(index);
              }}
            >
              <div className="card-front">?</div>
              <div className="card-back">{card.emoji}</div>
            </div>
          );
        })}
      </div>
      <button onClick={resetGame} className="reset-button">
        Նոր խաղ
      </button>
    </div>
  );
};

export default CardGame;
