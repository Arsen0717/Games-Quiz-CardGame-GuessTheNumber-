import React, { useState } from 'react';

import './App.css';
import Slider from './Components/Slider/Slider';
import SocialLinks from './Components/SocialLinks/SocialLinks';
import TodoList from './Components/features/TodoList/TodoList';
import MultiplicationTable from './Components/features/MultiplicationTable/MultiplicationTable';
import GuessTheNumber from './Components/features/GuessTheNumber/GuessTheNumber';
import CardGame from './Components/features/CardGame/CardGame';
import Quiz from './Components/features/Quiz/Quiz';
import Clock from './Components/features/Clock/Clock';
import Calendar from './Components/features/Calendar/Calendar';
import TemperatureConverter from './Components/features/TemperatureConverter/TemperatureConverter';
import Timer from './Components/features/Timer/Timer';


function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [loginOpen, setLoginOpen] = useState(false);
  const [userData, setUserData] = useState(null);

  const [form, setForm] = useState({ username: '', password: '' });
  const [formErrors, setFormErrors] = useState({});

  const validate = () => {
    const errors = {};
    if (!form.username.match(/^[a-zA-Z0-9_]{3,}$/)) {
      errors.username = "Username must be 3+ characters (letters, numbers, _)";
    }
    if (!form.password.match(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/)) {
      errors.password = "Password min 6 chars, letters & numbers";
    }
    return errors;
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    const errors = validate();
    setFormErrors(errors);
    if (Object.keys(errors).length === 0) {
      setUserData(form);
      setLoginOpen(false);
    }
  };

  return (
    <div className="app-container">

      <header>
        <h1>📱 Մուլտիֆունկցիոնալ React Ապլիկացիա</h1>
        <div className="top-right">
          <button onClick={() => setLoginOpen(true)}>Գրանցում / Մուտք</button>
        </div>
      </header>

      <section className="search-section">
        <input
          type="search"
          placeholder="Փնտրիր..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
        />
      </section>

      <section className="slider-section">
        <Slider />
      </section>

      <section className="social-section">
        <SocialLinks />
      </section>

      <main>
        <Clock  searchTerm={searchTerm}/>
        <Calendar searchTerm={searchTerm}/>
        <TemperatureConverter searchTerm={searchTerm}/>
        <Timer searchTerm={searchTerm}/>
        <TodoList searchTerm={searchTerm} />
        <MultiplicationTable searchTerm={searchTerm}/>
        <GuessTheNumber searchTerm={searchTerm}/>
        <CardGame searchTerm={searchTerm}/>
        <Quiz searchTerm={searchTerm}/>
      </main>

      {loginOpen && (
        <div className="modal">
          <div className="modal-content">
            <h2>Մուտք / Գրանցում</h2>
            <form onSubmit={handleLoginSubmit} noValidate>
              <div className="form-group">
                <label>Օգտագործողի անուն</label>
                <input
                  type="text"
                  value={form.username}
                  onChange={e => setForm({...form, username: e.target.value})}
                />
                {formErrors.username && <p className="error">{formErrors.username}</p>}
              </div>
              <div className="form-group">
                <label>Գաղտնաբառ</label>
                <input
                  type="password"
                  value={form.password}
                  onChange={e => setForm({...form, password: e.target.value})}
                />
                {formErrors.password && <p className="error">{formErrors.password}</p>}
              </div>
              <button type="submit">Մուտք</button>
              <button type="button" onClick={() => setLoginOpen(false)}>Փակել</button>
            </form>
          </div>
        </div>
      )}

      {userData && (
        <section className="user-json">
          <h3>Գրանցված Տվյալներ (JSON)</h3>
          <pre>{JSON.stringify(userData, null, 2)}</pre>
        </section>
      )}

    </div>
  );
}

export default App;
