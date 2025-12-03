import React from "react";

function CompletedTasks() {
  const tasks = [
    { id: 1, title: "Buy groceries", completed: true },
    { id: 2, title: "Clean the house", completed: false },
    { id: 3, title: "Finish React project", completed: true },
    { id: 4, title: "Call friend", completed: false },
  ];

  const completedTasks = tasks.filter((task) => task.completed);

  return (
    <section>
      <h2>Mini Project 3: Completed Task List</h2>
      <ul>
        {completedTasks.map((task) => (
          <React.Fragment key={task.id}>
            <li>{task.title}</li>
          </React.Fragment>
        ))}
      </ul>
    </section>
  );
}

export default CompletedTasks;
