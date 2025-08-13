

import { useState, useRef, useEffect } from 'react';
import './Timer.css';

const Timer = ({ searchTerm }) => {
  const visibleTerms = 'վայրկյանաչափ հետհաշվարկ ժամաչափ timer секунд секундомер';
  const isVisible = visibleTerms.includes(searchTerm?.toLowerCase());
  if (!isVisible) return null;

  const [seconds, setSeconds] = useState(0);
  const [countdownValue, setCountdownValue] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [isCountdown, setIsCountdown] = useState(false);
  const intervalRef = useRef(null);
  

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setSeconds(prev => isCountdown ? Math.max(prev - 1, 0) : prev + 1);
      }, 1000);
    }

    return () => clearInterval(intervalRef.current);
  }, [isRunning, isCountdown]);

  useEffect(() => {
    if (isCountdown && seconds === 0 && isRunning) {
      clearInterval(intervalRef.current);
      setIsRunning(false);
      alert('Հետհաշվարկն ավարտվեց ⏰');
    }
  }, [seconds, isCountdown, isRunning]);

  const startTimer = () => {
    if (isCountdown) {
      const val = parseInt(countdownValue);
      if (!isNaN(val) && val > 0) {
        setSeconds(val);
        setIsRunning(true);
      }
    } else {
      setIsRunning(true);
    }
  };

  const stopTimer = () => {
    clearInterval(intervalRef.current);
    setIsRunning(false);
  };

  const resetTimer = () => {
    stopTimer();
    setSeconds(0);
  };

  return (
    <div className="timer-container">
      <h2>⏱ Վայրկյանաչափ / Հետհաշվարկ</h2>

      <div className="timer-display">
        {seconds} վայրկյան
      </div>

      <div className="timer-controls">
        <button onClick={startTimer} disabled={isRunning}>Սկսել</button>
        <button onClick={stopTimer}>Կանգ</button>
        <button onClick={resetTimer}>Սկզբից</button>
      </div>

      <div className="countdown-section">
        <label>
          Հետհաշվարկի ռեժիմ
          <input
            type="checkbox"
            checked={isCountdown}
            onChange={(e) => setIsCountdown(e.target.checked)}
          />
        </label>

        {isCountdown && (
          <input
            type="number"
            placeholder="Մուտքագրիր վայրկյաններ"
            value={countdownValue}
            onChange={(e) => setCountdownValue(e.target.value)}
          />
        )}
      </div>
    </div>
  );
};

export default Timer;
