import { useState } from 'react';
import './TemperatureConverter.css';

const TemperatureConverter = ({ searchTerm }) => {
  const [celsius, setCelsius] = useState('');
  const [fahrenheit, setFahrenheit] = useState('');
  const [kelvin, setKelvin] = useState('');

  const isVisible = 'ջերմաստիճան ցելսիուս կելվին ֆարենհայտ temperature'.includes(searchTerm?.toLowerCase());
  if (!isVisible) return null;

  const handleCelsiusChange = (value) => {
    setCelsius(value);
    if (value === '') {
      setFahrenheit('');
      setKelvin('');
      return;
    }
    const c = parseFloat(value);
    setFahrenheit(((c * 9) / 5 + 32).toFixed(2));
    setKelvin((c + 273.15).toFixed(2));
  };

  const handleFahrenheitChange = (value) => {
    setFahrenheit(value);
    if (value === '') {
      setCelsius('');
      setKelvin('');
      return;
    }
    const f = parseFloat(value);
    const c = ((f - 32) * 5) / 9;
    setCelsius(c.toFixed(2));
    setKelvin((c + 273.15).toFixed(2));
  };

  const handleKelvinChange = (value) => {
    setKelvin(value);
    if (value === '') {
      setCelsius('');
      setFahrenheit('');
      return;
    }
    const k = parseFloat(value);
    const c = k - 273.15;
    setCelsius(c.toFixed(2));
    setFahrenheit(((c * 9) / 5 + 32).toFixed(2));
  };

  return (
    <div className="temp-converter">
      <h2>Ջերմաստիճանի Փոխարկիչ</h2>

      <input
        type="number"
        placeholder="Ցելսիուս"
        value={celsius}
        onChange={(e) => handleCelsiusChange(e.target.value)}
      />
      <input
        type="number"
        placeholder="Ֆարենհայտ"
        value={fahrenheit}
        onChange={(e) => handleFahrenheitChange(e.target.value)}
      />
      <input
        type="number"
        placeholder="Կելվին"
        value={kelvin}
        onChange={(e) => handleKelvinChange(e.target.value)}
      />
    </div>
  );
};

export default TemperatureConverter;
