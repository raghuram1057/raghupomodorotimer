import { useState, useRef } from 'react'
import './App.css'

function App() {
   
  // Timer state in seconds (25 minutes = 1500 seconds)
  const [timeLeft, setTimeLeft] = useState(1500);
  const [isRunning, setIsRunning] = useState(false);
  const timerRef = useRef(null);

  // Format time as MM:SS
  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const onStart = () => {
    if (!isRunning && timeLeft > 0) {
      setIsRunning(true);
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            setIsRunning(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      console.log(timerRef.current);
    }
  };

  const onStop = () => {
    setIsRunning(false);
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
  };

  const onReset = () => {
    onStop();
    setTimeLeft(1500);
  };

  const onShortBreak = () =>{
    setTimeLeft(300);
    setIsRunning(false)
  }


  const onLongBreak = () =>{
    setTimeLeft(900);
    setIsRunning(false)

  }


  return (
    <>
      <div className='timer-container'>
        <h1>Timer</h1>
        <h1>{formatTime(timeLeft)}</h1>
        <div className='button-container'>
          <button className='start-button' onClick={onStart} disabled={isRunning || timeLeft === 0}>Start</button>
          <button className="stop-button" onClick={onStop} disabled={!isRunning}>Stop</button>
          <button className = "reset-button" onClick={onReset}>Reset</button>
        </div>
          {/* Short Break and Long Break buttons can be implemented later */}
        <div className='button-container'>
          <button className='short-break-button' disabled={isRunning} onClick={onShortBreak}>Short Break</button>
          <button className="long-break-button" disabled={isRunning} onClick={onLongBreak}>Long Break</button>
        </div>
      </div>
    </>
  )
}

export default App
