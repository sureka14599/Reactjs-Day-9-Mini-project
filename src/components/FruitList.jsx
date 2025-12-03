import React from "react";

function FruitList() {
  const fruits = ["Apple", "Banana", "Orange", "Mango", "Grapes"];

  return (
    <section>
      <h2>Mini Project 1: Fruit List</h2>
      <ul>
        {fruits.map((fruit, index) => (
          <React.Fragment key={index}>
            <li>{fruit}</li>
          </React.Fragment>
        ))}
      </ul>
    </section>
  );
}

export default FruitList;
