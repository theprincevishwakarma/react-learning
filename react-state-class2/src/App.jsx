import "./App.css";
import Lottery from "./Lottery";
import Ticket from "./Ticket";
import TicketNum from "./TicketNum";
import TodoList from "./TodoList";
import { sum } from "./helper";

function App() {
  let winningSum = (ticket) => {
    // return sum(arr) === 15;
    // return arr[0] == 0;
    return ticket.every((num) => num === ticket[0]);
  };

  return (
    <>
      <Lottery n={3} winningSum={winningSum} />
    </>
  );
}

export default App;
