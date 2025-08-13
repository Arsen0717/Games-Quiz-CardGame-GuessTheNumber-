import { useState } from 'react';
import './Converter.css';

const Converter = ({ searchTerm }) => {
  const isVisible = 'փոխարկիչ փոխել փոխակերպել փոխարկում ջերմաստիճան դրամ converter convert currency temperature money'.includes(searchTerm.toLowerCase());
  if (!isVisible) return null;

  const [amount, setAmount] = useState('');
  const [converted, setConverted] = useState(null);
  const [currencyFrom, setCurrencyFrom] = useState('USD');
  const [currencyTo, setCurrencyTo] = useState('EUR');

  const rates = {
    USD: 1,
    EUR: 0.93,
    AMD: 385,
    RUB: 88,
  };

  const handleConvert = () => {
    if (!isNaN(amount) && amount !== '') {
      const result = (amount / rates[currencyFrom]) * rates[currencyTo];
      setConverted(result.toFixed(2));
    }
  };

  const [temp, setTemp] = useState('');
  const [fromUnit, setFromUnit] = useState('C');
  const [toUnit, setToUnit] = useState('F');
  const [tempResult, setTempResult] = useState(null);

  const convertTemp = () => {
    let result = parseFloat(temp);
    if (isNaN(result)) return;

    if (fromUnit === 'C') {
      if (toUnit === 'F') result = result * 9/5 + 32;
      else if (toUnit === 'K') result = result + 273.15;
    } else if (fromUnit === 'F') {
      if (toUnit === 'C') result = (result - 32) * 5/9;
      else if (toUnit === 'K') result = (result - 32) * 5/9 + 273.15;
    } else if (fromUnit === 'K') {
      if (toUnit === 'C') result = result - 273.15;
      else if (toUnit === 'F') result = (result - 273.15) * 9/5 + 32;
    }

    setTempResult(result.toFixed(2));
  };

  return (
    <div className="converter-container">
      <h2>💱 Փոխարկիչ</h2>

      <div className="section">
        <h3>Դրամի փոխարկիչ</h3>
        <input
          type="number"
          placeholder="Գումար"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <select value={currencyFrom} onChange={(e) => setCurrencyFrom(e.target.value)}>
          {Object.keys(rates).map(key => <option key={key} value={key}>{key}</option>)}
        </select>
        <span>→</span>
        <select value={currencyTo} onChange={(e) => setCurrencyTo(e.target.value)}>
          {Object.keys(rates).map(key => <option key={key} value={key}>{key}</option>)}
        </select>
        <button onClick={handleConvert}>Փոխարկել</button>
        {converted && <div className="result">Արդյունք՝ {converted} {currencyTo}</div>}
      </div>

      <div className="section">
        <h3>Ջերմաստիճանի փոխարկիչ</h3>
        <input
          type="number"
          placeholder="Ջերմաստիճան"
          value={temp}
          onChange={(e) => setTemp(e.target.value)}
        />
        <select value={fromUnit} onChange={(e) => setFromUnit(e.target.value)}>
          <option value="C">Ցելսիուս</option>
          <option value="F">Ֆարենհայտ</option>
          <option value="K">Կելվին</option>
        </select>
        <span>→</span>
        <select value={toUnit} onChange={(e) => setToUnit(e.target.value)}>
          <option value="C">Ցելսիուս</option>
          <option value="F">Ֆարենհայտ</option>
          <option value="K">Կելվին</option>
        </select>
        <button onClick={convertTemp}>Փոխարկել</button>
        {tempResult && <div className="result">Արդյունք՝ {tempResult} {toUnit}</div>}
      </div>
    </div>
  );
};

export default Converter;
