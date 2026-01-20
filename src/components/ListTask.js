import { useDispatch, useSelector } from "react-redux";
import Task from "./Task";
import { setFilter } from "../redux/tasksSlice";

/**
 * ListTask Component
 * Displays filtered tasks
 */
function ListTask() {
  const dispatch = useDispatch();
  const { list, filter } = useSelector((state) => state.tasks);

  const filteredTasks = list.filter(task => {
    if (filter === "done") return task.isDone;
    if (filter === "notDone") return !task.isDone;
    return true;
  });

  return (
    <div>
      <div>
        <button onClick={() => dispatch(setFilter("all"))}>All</button>
        <button onClick={() => dispatch(setFilter("done"))}>Done</button>
        <button onClick={() => dispatch(setFilter("notDone"))}>Not Done</button>
      </div>

      {filteredTasks.map(task => (
        <Task key={task.id} task={task} />
      ))}
    </div>
  );
}

export default ListTask;
