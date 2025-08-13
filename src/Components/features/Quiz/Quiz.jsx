import { useState } from 'react';
import './Quiz.css';

const questions = [
  {
    question: 'Ո՞րն է Հայաստանի մայրաքաղաքը։',
    options: ['Գյումրի', 'Վանաձոր', 'Երևան', 'Հրազդան'],
    correct: 'Երևան'
  },
  {
    question: 'Ի՞նչ գույն ունի ֆլամինգոն։',
    options: ['Կապույտ', 'Վարդագույն', 'Դեղին', 'Սպիտակ'],
    correct: 'Վարդագույն'
  },
  {
    question: 'Որ թվականից է Հայաստանը անկախ պետություն։',
    options: ['1988', '1990', '1991', '1992'],
    correct: '1991'
  }
];

const Quiz = ({ searchTerm }) => {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

   const isVisible = 'quiz հարցեր թեստ'.includes(searchTerm.toLowerCase());
  if (!isVisible) return null;

  const handleAnswer = (answer) => {
    if (answer === questions[current].correct) {
      setScore(score + 1);
    }

    const next = current + 1;
    if (next < questions.length) {
      setCurrent(next);
    } else {
      setShowResult(true);
    }
  };

  const restartQuiz = () => {
    setCurrent(0);
    setScore(0);
    setShowResult(false);
  };

  return (
    <div className="quiz-container">
      <h2>📚 Վիկտորինա</h2>

      {showResult ? (
        <div className="result">
          <p>Քո միավորները՝ {score} / {questions.length}</p>
          <button onClick={restartQuiz}>Սկսել նորից</button>
        </div>
      ) : (
        <div className="question-box">
          <p><strong>Հարց {current + 1}․</strong> {questions[current].question}</p>
          <div className="options">
            {questions[current].options.map((option, idx) => (
              <button key={idx} onClick={() => handleAnswer(option)}>
                {option}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Quiz;
