function printHello() {
  console.log("hello");
}

function printBye() {
  console.log("bye");
}

function handleHover() {
  console.log("hover");
}

function handoubleClick() {
  console.log("dbclick");
}

export default function Button() {
  return (
    <div>
      <button onClick={printHello}>click me!</button>
      <p onClick={printBye}>this parah is for event demo</p>
      <p onMouseOver={handleHover}>
        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quaerat sequi
        velit unde similique, nisi consectetur, ratione ut sit possimus quis
        accusamus vel accusantium nulla qui dignissimos inventore, ducimus
        blanditiis eveniet.
      </p>
      <button onDoubleClick={handoubleClick}>Double click here!</button>
    </div>
  );
}
