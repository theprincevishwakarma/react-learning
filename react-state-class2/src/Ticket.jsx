import TicketNum from "./TicketNum";

export default function Ticket({ arr = 1 }) {
  return (
    <div>
      <TicketNum num={5} />
      <TicketNum num={2} />
      <TicketNum num={5} />
    </div>
  );
}
