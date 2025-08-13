import  { useState} from 'react';
import './GuessTheNumber.css';

const GuessTheNumber = ({ searchTerm }) => {
  const [secret, setSecret] = useState(generateRandom());
  const [guess, setGuess] = useState('');
  const [message, setMessage] = useState('');
  const [attempts, setAttempts] = useState(0);

  const isVisible = 'guess գուշակիր թիվ'.includes(searchTerm.toLowerCase());
  if (!isVisible) return null;

  function generateRandom() {
    return Math.floor(Math.random() * 100) + 1;
  }

  const checkGuess = () => {
    const num = Number(guess);
    if (!num || num < 1 || num > 100) {
      setMessage('Մուտքագրեք թիվ 1-ից 100 միջակայքում։');
      return;
    }
    setAttempts(prev => prev + 1);
    if (num === secret) {
      setMessage(`🎉 Ճիշտ է: ${secret}-ն էր: Փորձեր՝ ${attempts + 1}`);
    } else if (num < secret) {
      setMessage('📈 Ավելի մեծ թիվ է։');
    } else {
      setMessage('📉 Ավելի փոքր թիվ է։');
    }
  };

  const restartGame = () => {
    setSecret(generateRandom());
    setGuess('');
    setMessage('');
    setAttempts(0);
  };

  return (
    <div className="guess-container">
      <h2>🎯 Գուշակիր Թիվը</h2>
      <p>Համակարգը ընտրել է թիվ 1-ից 100։ Փորձիր գուշակել։</p>
      <input
        type="number"
        placeholder="Գուշակիր թիվ"
        value={guess}
        onChange={(e) => setGuess(e.target.value)}
      />
      <button onClick={checkGuess}>Ստուգել</button>
      <button onClick={restartGame}>Նոր խաղ</button>
      <p className="message">{message}</p>
    </div>
  );
};

export default GuessTheNumber;
