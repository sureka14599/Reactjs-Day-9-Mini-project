import React from "react";
import FruitList from "./components/FruitList";
import UserTable from "./components/UserTable";
import CompletedTasks from "./components/CompletedTasks";
import NumberList from "./components/NumberList";

function App() {
  return (
    <div style={{ padding: "24px", fontFamily: "sans-serif" }}>
      <h1>React Mini Projects – Fragments & Keys</h1>

      <FruitList />
      <UserTable />
      <CompletedTasks />
      <NumberList />
    </div>
  );
}

export default App;
