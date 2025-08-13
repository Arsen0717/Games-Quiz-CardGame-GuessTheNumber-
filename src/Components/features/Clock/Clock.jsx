import { useEffect, useState } from 'react';
import './Clock.css';

const Clock = ({ searchTerm }) => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const isVisible = 'ժամ ժամացույց ժամեր ժաման clock time'.includes(searchTerm.toLowerCase());
  if (!isVisible) return null;

  const hours = time.getHours();
  const minutes = time.getMinutes();
  const seconds = time.getSeconds();

  const hourDeg = (hours % 12) * 30 + minutes * 0.5;
  const minuteDeg = minutes * 6;
  const secondDeg = seconds * 6;

  return (
    <div className="clock-container">
      <div className="digital-clock">
      <h2>Թվային Ժամացույց</h2>
        {time.toLocaleTimeString()}
      </div>
      
<h2 className='analog'>Անալոգ Ժամացույց</h2>
<div className="analog-clock">
  {[...Array(12)].map((_, i) => {
    const angle = (i + 1) * 30; 
    return (
      <div
        key={i}
        className="clock-number"
        style={{
          transform: `rotate(${angle}deg) translate(0, -90px) rotate(-${angle}deg)`,
        }}
      >
        {i + 1}
      </div>
    );
  })}

  <div className="hand hour" style={{ transform: `rotate(${hourDeg}deg)` }}></div>
  <div className="hand minute" style={{ transform: `rotate(${minuteDeg}deg)` }}></div>
  <div className="hand second" style={{ transform: `rotate(${secondDeg}deg)` }}></div>
  <div className="center-dot"></div>
</div>
    </div>
  );
};

export default Clock;
