import { useState } from "react";
import "./App.css";

function App() {
  const symbols = ["🍒", "🍋", "🍊", "🍉", "🍇"];
  const [result, setResult] = useState([0, 0, 0, 0, 0]);
  const [message, setMessage] = useState("");
  const [spinning, setSpinning] = useState(false);
  const [userwin, setUserwin] = useState(0);
  const [userloss, setUserloss] = useState(0);

  function spinSlots() {
    if (spinning) return;
    setSpinning(true);
    setMessage("🎰 Spinning...");

    const finalResult = [];
    const spinIntervals = [];

    for (let i = 0; i < 5; i++) {
      spinIntervals[i] = setInterval(() => {
        setResult((prev) => {
          const newRes = [...prev];
          newRes[i] = Math.floor(Math.random() * symbols.length);
          return newRes;
        });
      }, 100);
    }

    for (let i = 0; i < 5; i++) {
      setTimeout(() => {
        clearInterval(spinIntervals[i]);
        const rand = Math.floor(Math.random() * symbols.length);
        finalResult[i] = rand;
        setResult((prev) => {
          const newRes = [...prev];
          newRes[i] = rand;
          return newRes;
        });

        if (i === 4) {
          setTimeout(() => {
            calculateWin(finalResult);
            setSpinning(false);
          }, 300);
        }
      }, 1000 + i * 400);
    }
  }

  function calculateWin(arr) {
    const count = {};
    let max = 0;

    for (let i of arr) {
      count[i] = (count[i] || 0) + 1;
      max = Math.max(max, count[i]);
    }

    if (max === 5) {
      setMessage("💎 JACKPOT! All matched!");
      setUserwin((w) => w + 1);
    } else if (max === 4) {
      setMessage("🔥 Big Win!");
      setUserwin((w) => w + 1);
    } else if (max === 3) {
      setMessage("✨ You Win!");
      setUserwin((w) => w + 1);
    } else {
      setMessage("😢 Try Again!");
      setUserloss((l) => l + 1);
    }
  }

  function resetScore() {
    setUserwin(0);
    setUserloss(0);
    setMessage("🧹 Scores reset successfully!");
  }

  return (
    <div className="container">
      <h1>🎰 Test Your Luck!</h1>

      <div className="screen">
        {result.map((r, i) => (
          <h2 key={i} className={spinning ? "spin" : ""}>
            {symbols[r]}
          </h2>
        ))}
      </div>

      <h2>{message}</h2>

      <button onClick={spinSlots} disabled={spinning}>
        {spinning ? "Spinning..." : "Spin"}
      </button>

      <div className="scoreboard">
        <h3>🏆 Total Wins: {userwin}</h3>
        <h3>💀 Total Losses: {userloss}</h3>
      </div>

      <button onClick={resetScore} className="reset-btn">
        Reset Score
      </button>
    </div>
  );
}

export default App;
