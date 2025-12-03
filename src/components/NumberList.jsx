import React from "react";

function NumberList() {
  const numbers = [12, 67, 89, 23, 51, 40, 99, 73];

  const greaterThan50 = numbers.filter((num) => num > 50);

  return (
    <section>
      <h2>Mini Project 4: Numbers &gt; 50</h2>
      <ul>
        {greaterThan50.map((num, index) => (
          <React.Fragment key={index}>
            <li>{num}</li>
          </React.Fragment>
        ))}
      </ul>
    </section>
  );
}

export default NumberList;
