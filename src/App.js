import AddTask from "./components/AddTask";
import ListTask from "./components/ListTask";

/**
 * Main App Component
 */
function App() {
  return (
    <div>
      <h1>📝 Redux To-Do App</h1>
      <AddTask />
      <ListTask />
    </div>
  );
}

export default App;

