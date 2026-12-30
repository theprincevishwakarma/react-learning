import { useState } from "react";
import "./Lottery.css";
import { genTicket, sum } from "./helper";

export default function Lottery() {
  let [ticket, setTicket] = useState([7, 7, 7]);
  let isWining = sum(ticket) === 15;

  let buyTicket = () => {
    setTicket(genTicket(3));
  };

  return (
    <div>
      <h1>Lottery Game!</h1>
      <div className="ticket">
        <span>{ticket[0]}</span>
        <span>{ticket[1]}</span>
        <span>{ticket[2]}</span>
      </div>
      <button onClick={buyTicket}>Buy New Ticket</button>
      <h3>{isWining && "Congratulation, you win!"}</h3>
    </div>
  );
}
