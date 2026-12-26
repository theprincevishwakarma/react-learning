function printHello() {
  console.log("hello");
}

function printBye() {
  console.log("bye");
}

export default function Button() {
  return (
    <div>
      <button onClick={printHello}>click me!</button>
      <p onClick={printBye}>this parah is for event demo</p>
    </div>
  );
}
