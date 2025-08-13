import { useState } from 'react';
import './Calendar.css';

const Calendar = ({ searchTerm }) => {
  const isVisible = 'օրացույց calendar date ամիս օր'.includes(searchTerm.toLowerCase());
  if (!isVisible) return null;

  const today = new Date();
  const [currentDate, setCurrentDate] = useState(new Date(today.getFullYear(), today.getMonth(), 1));

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay(); 

  const days = [];
  for (let i = 0; i < firstDay; i++) {
    days.push(null); 
  }
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(i);
  }

  const monthNames = [
    'Հունվար', 'Փետրվար', 'Մարտ', 'Ապրիլ', 'Մայիս', 'Հունիս',
    'Հուլիս', 'Օգոստոս', 'Սեպտեմբեր', 'Հոկտեմբեր', 'Նոյեմբեր', 'Դեկտեմբեր'
  ];

  const weekDays = ['ԿԻ', 'ԵԿ', 'ԵՐ', 'ՉՈ', 'ՀՆ', 'ՈՒ', 'ՇԲ'];

  const handlePrev = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const handleNext = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  return (
    <div className="calendar-container">
      <h2>📅 Օրացույց</h2>
      <div className="calendar-header">
        <button onClick={handlePrev}>&lt;</button>
        <span>{monthNames[month]} {year}</span>
        <button onClick={handleNext}>&gt;</button>
      </div>

      <div className="calendar-grid">
        {weekDays.map((day, index) => (
          <div key={index} className="calendar-day-name">{day}</div>
        ))}

        {days.map((day, index) => (
          <div key={index} className="calendar-day">
            {day !== null ? day : ''}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Calendar;
