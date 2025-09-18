import { useState } from 'react';
import './Counter.css';

export default function Counter() {
  const [count, setCount] = useState(0);
  const handlePlusClick = () => {
    setCount((prev) => prev + 1);
  };
  const handleMinusClick = () => {
    setCount((prev) => Math.max(prev - 1, 0));
  };
  const handleResetClick = () => {
    setCount(0);
  };

  return (
    <>
      <h2 style={{ textDecoration: 'underline', textUnderlineOffset: '8px' }}>
        Task - 01: Counter
      </h2>
      <div>
        <div className="counterDisplay">
          <span className="counterDigit">{count.toString().padStart(2, '0')}</span>
          <span className="counterName">Days</span>
        </div>
        <div className="counterActionBtn">
          <div className="counterBtn">
            <button onClick={handleMinusClick} disabled={count === 0}>
              {' '}
              Prev{' '}
            </button>
            <button onClick={handlePlusClick}> Next </button>
          </div>
          <div>
            <button onDoubleClick={handleResetClick} disabled={count < 3}>
              Reset
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
