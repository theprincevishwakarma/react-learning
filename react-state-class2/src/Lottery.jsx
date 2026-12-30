import { useState } from "react";

export default function Lottery() {
  let winNo = 15;
  let [ticket, setTicket] = useState(777);
  let [win, setWin] = useState(false);

  let generateLotteryTicket = () => {
    let lotteryNo = Math.floor(Math.random() * 900) + 100;
    let lno = lotteryNo;
    let win = 0;
    while (lno !== 0) {
      win += lno % 10;
      lno = Math.trunc(lno / 10);
    }
    setWin(win === winNo);
    setTicket(lotteryNo);
  };

  return (
    <div>
      {win ? <h4>Lottery 'Congratulation' you win!</h4> : <h4>Lottery</h4>}

      <p>Lottery Ticket = {ticket}</p>
      <button onClick={generateLotteryTicket}>Get New Ticket</button>
    </div>
  );
}
