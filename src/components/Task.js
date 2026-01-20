import { useState } from "react";
import { useDispatch } from "react-redux";
import { toggleTask, editTask } from "../redux/tasksSlice";

/**
 * Task Component
 * Displays and edits a single task
 */
function Task({ task }) {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(task.description);

  const handleEdit = () => {
    dispatch(editTask({ id: task.id, description: text }));
    setIsEditing(false);
  };

  return (
    <div style={{ textDecoration: task.isDone ? "line-through" : "none" }}>
      <input
        type="checkbox"
        checked={task.isDone}
        onChange={() => dispatch(toggleTask(task.id))}
      />

      {isEditing ? (
        <>
          <input value={text} onChange={(e) => setText(e.target.value)} />
          <button onClick={handleEdit}>Save</button>
        </>
      ) : (
        <>
          <span>{task.description}</span>
          <button onClick={() => setIsEditing(true)}>Edit</button>
        </>
      )}
    </div>
  );
}

export default Task;
