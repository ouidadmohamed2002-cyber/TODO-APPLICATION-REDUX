import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  list: [],
  filter: "all", // all | done | notDone
};

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    addTask: (state, action) => {
      state.list.push({
        id: Date.now(),
        description: action.payload,
        isDone: false,
      });
    },

    toggleTask: (state, action) => {
      const task = state.list.find(t => t.id === action.payload);
      if (task) task.isDone = !task.isDone;
    },

    editTask: (state, action) => {
      const { id, description } = action.payload;
      const task = state.list.find(t => t.id === id);
      if (task) task.description = description;
    },

    setFilter: (state, action) => {
      state.filter = action.payload;
    },
  },
});

export const { addTask, toggleTask, editTask, setFilter } = tasksSlice.actions;
export default tasksSlice.reducer;
