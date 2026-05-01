import { useRef, useState } from 'react';

export default function Timer() {
  const [seconds, setSeconds] = useState(0);
  const timerRef = useRef(null);

  const Start = () => {
    if (timerRef.current) return;

    timerRef.current = setInterval(() => {
      setSeconds(prev => prev + 1);
    }, 1000);
  };

  const Stop = () => {
    clearInterval(timerRef.current);
    timerRef.current = null;
  };

  const Reset = () => {
    clearInterval(timerRef.current);
    timerRef.current = null;
    setSeconds(0);
  };

  return (
    <div className='timer'>
      <h1>Timer: {seconds}</h1>
      <button onClick={Start}>Start</button>
      <button onClick={Stop}>Stop</button>
      <button onClick={Reset}>Reset</button>
    </div>
  );
}