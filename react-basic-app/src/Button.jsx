function handleClick(event) {
  console.log("hello");
  console.log(event);
}

function handleHover() {
  console.log("bye");
}

function handoubleClick() {
  console.log("dbclick");
}

export default function Button() {
  return (
    <div>
      <button onClick={handleClick}>click me!</button>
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
