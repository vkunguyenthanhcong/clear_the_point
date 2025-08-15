import { Helmet } from 'react-helmet';
import './App.css';
import React, { useEffect, useMemo, useRef, useState } from "react";
import CircleButton from "./components/CircleButtonComponent";

export default function App() {
  const [point, setPoint] = useState(0);
  const [time, setTime] = useState(0);
  const [started, setStarted] = useState(false);
  const [finishedCount, setFinishedCount] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [autoPlay, setAutoPlay] = useState(false);
  const [seed, setSeed] = useState(0);
  const [title, setTitle] = useState('');
  const [color, setColor] = useState('');
  const btnRefs = useMemo(() => Array.from({ length: point }, () => React.createRef()), [point, seed]);

  const startGame = () => {
    if (point != 0) {
      setFinishedCount(0);
      setGameOver(false);
      setStarted(true);
    }
  };
  const restartGame = () => {
    setTime(0);
    setPoint(point);
    setFinishedCount(0);
    setGameOver(false);
    setStarted(true);
    setSeed((prev) => prev + 1);
    setAutoPlay(false);
  }
  const handleFinishOne = () => {
    setFinishedCount((c) => {
      const next = c + 1;
      return next;
    });
  };
  useEffect(() => {
    if (!started || gameOver || !autoPlay) return;

    const autoId = setInterval(() => {
      const index = finishedCount; // luôn lấy từ state
      if (index < btnRefs.length && btnRefs[index]?.current) {
        btnRefs[index].current.press();
      } else {
        clearInterval(autoId);
      }
    }, 1500);

    return () => clearInterval(autoId);
  }, [started, gameOver, autoPlay, finishedCount, btnRefs]);

  useEffect(() => {
    if (!started || gameOver) return;
    const id = setInterval(() => {
      setTime((prev) => {
        const next = +(prev + 0.1).toFixed(1);
        return next;
      });
    }, 100);
    return () => clearInterval(id);
  }, [started, gameOver]);
  return (
    <div className='body-main'>
      <Helmet>
        <title>CLEAR THE POINT</title>
      </Helmet>
      {gameOver ? <h3><b style={{ color: `${color}` }}>{title}</b></h3> : <h3><b>LET'S PLAY</b></h3>}
      <div>Points : <input type='number' min={1} value={point} onChange={(e) => setPoint(Math.max(1, Number(e.target.value)))} /></div><br />
      <div>Times: {time}</div><br />
      {!started ? <button onClick={startGame}>Start</button> : <button onClick={restartGame}>Restart</button>}
      {!gameOver && started && (!autoPlay ? <button style={{ marginLeft: "10px" }} onClick={() => setAutoPlay(true)}>Auto Play On</button> : <button style={{ marginLeft: "10px" }} onClick={() => setAutoPlay(false)}>Auto Play OFF</button>)}

      <div key={seed} className="body-game">
        {started &&
          Array.from({ length: point }, (_, i) => (
            <CircleButton
              key={i}
              id={i}
              num={i + 1}
              ref={btnRefs[i]}
              point={point}
              finishedCount={finishedCount}
              onFinish={handleFinishOne}
              gameOver={gameOver}
              setGameOver={setGameOver}
              setTitle={setTitle}
              setColor={setColor}
            />
          ))}
      </div>
      {!gameOver && started && <p>Next : {finishedCount === point ? finishedCount : finishedCount + 1}</p>}
    </div>
  );
}

