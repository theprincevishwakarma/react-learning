import { useState } from "react";
import "./Lottery.css";
import { genTicket, sum } from "./helper";
import Ticket from "./Ticket";
import Button from "./Button";

export default function Lottery({ n = 3, winningSum }) {
  let [ticket, setTicket] = useState(() => genTicket(n));

  let isWining = winningSum(ticket);

  let buyTicket = () => {
    setTicket(genTicket(n));
  };

  return (
    <div>
      <h1>Lottery Game!</h1>
      <Ticket ticket={ticket} />
      <Button action={buyTicket} />
      <h3>{isWining && "Congratulation, you win!"}</h3>
    </div>
  );
}
